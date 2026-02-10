use napi::bindgen_prelude::*;
use napi_derive::napi;

#[napi]
pub fn args() -> Vec<Uint8Array> {
    todo!()
}

#[napi]
pub fn current_dir() -> Uint8Array {
    todo!()
}

#[napi]
pub fn current_exe() -> Uint8Array {
    todo!()
}

#[napi]
pub fn home_dir() -> Option<Uint8Array> {
    todo!()
}

#[napi]
pub fn unsafe_remove_var(key: &[u8]) -> bool {
    todo!()
}

#[napi]
pub fn unsafe_set_var(key: &[u8], value: &[u8]) {
    todo!()
}

#[napi]
pub fn temp_dir() -> Uint8Array {
    todo!()
}

#[napi]
pub fn var(key: &[u8]) -> Option<Uint8Array> {
    todo!()
}

#[napi]
pub fn vars() -> Vec<Vec<Uint8Array>> {
    todo!()
}