use wasm_bindgen::prelude::*;

#[wasm_bindgen]
pub fn invert_colors(input: &[u8]) -> Vec<u8> {
    input.iter().map(|b| 255 - b).collect()
}
