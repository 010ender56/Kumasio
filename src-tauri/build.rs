use std::{env, fs, path::Path};

fn main() {
    println!("cargo:rerun-if-changed=../package.json");
    println!("cargo:rerun-if-changed=Cargo.toml");

    let pkg_json_path = Path::new("../package.json");
    let pkg_json = fs::read_to_string(pkg_json_path)
        .expect("Failed to read ../package.json");

    let npm_version = pkg_json
        .lines()
        .find(|line| line.trim_start().starts_with("\"version\""))
        .and_then(|line| line.split(':').nth(1))
        .map(|val| val.trim().trim_matches(|c| c == '"' || c == ','))
        .expect("Could not find 'version' in ../package.json");

    let cargo_version = env::var("CARGO_PKG_VERSION")
        .expect("CARGO_PKG_VERSION not set");

    if npm_version != cargo_version {
        panic!(
            "\n\n❌ Version drift detected!\n\
             package.json: {npm_version}\n\
             Cargo.toml:   {cargo_version}\n"
        );
    }

    tauri_build::build();
}