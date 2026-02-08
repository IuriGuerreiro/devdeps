use std::process::Command;
use serde::Serialize;

#[derive(Serialize)]
pub struct CommandResult {
    pub stdout: String,
    pub stderr: String,
    pub success: bool,
}

#[tauri::command]
async fn run_command(program: String, args: Vec<String>) -> CommandResult {
    tauri::async_runtime::spawn_blocking(move || {
        let output = if cfg!(target_os = "windows") {
            Command::new("cmd")
                .arg("/C")
                .arg(&program)
                .args(&args)
                .output()
        } else {
            Command::new("sh")
                .arg("-c")
                .arg(format!("{} {}", program, args.join(" ")))
                .output()
        };

        match output {
            Ok(out) => CommandResult {
                stdout: String::from_utf8_lossy(&out.stdout).trim().to_string(),
                stderr: String::from_utf8_lossy(&out.stderr).trim().to_string(),
                success: out.status.success(),
            },
            Err(e) => CommandResult {
                stdout: String::new(),
                stderr: e.to_string(),
                success: false,
            },
        }
    })
    .await
    .unwrap_or_else(|e| CommandResult {
        stdout: String::new(),
        stderr: e.to_string(),
        success: false,
    })
}

#[tauri::command]
async fn run_install_command(program: String, args: Vec<String>) -> CommandResult {
    // Run on a background thread so long installs don't freeze the UI
    tauri::async_runtime::spawn_blocking(move || {
        let output = if cfg!(target_os = "windows") {
            Command::new("cmd")
                .arg("/C")
                .arg(&program)
                .args(&args)
                .output()
        } else {
            Command::new("sh")
                .arg("-c")
                .arg(format!("{} {}", program, args.join(" ")))
                .output()
        };

        match output {
            Ok(out) => CommandResult {
                stdout: String::from_utf8_lossy(&out.stdout).trim().to_string(),
                stderr: String::from_utf8_lossy(&out.stderr).trim().to_string(),
                success: out.status.success(),
            },
            Err(e) => CommandResult {
                stdout: String::new(),
                stderr: e.to_string(),
                success: false,
            },
        }
    })
    .await
    .unwrap_or_else(|e| CommandResult {
        stdout: String::new(),
        stderr: e.to_string(),
        success: false,
    })
}

#[tauri::command]
fn get_platform() -> String {
    if cfg!(target_os = "windows") {
        "windows".to_string()
    } else if cfg!(target_os = "macos") {
        "macos".to_string()
    } else {
        "linux".to_string()
    }
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .plugin(tauri_plugin_shell::init())
        .invoke_handler(tauri::generate_handler![
            run_command,
            run_install_command,
            get_platform,
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
