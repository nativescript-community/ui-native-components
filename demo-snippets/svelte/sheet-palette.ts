export const palettes = {
    light: { page: '#f4f4f4', text: '#1c1b1f', backgroundColor: '#ffffff', grabberColor: '#79747e' },
    dark: { page: '#121212', text: '#e6e1e5', backgroundColor: '#1c1b1f', grabberColor: '#938f99' }
};

export function paletteOf(dark: boolean) {
    return dark ? palettes.dark : palettes.light;
}

export function appearanceOf(dark: boolean) {
    const { backgroundColor, grabberColor } = paletteOf(dark);
    return { backgroundColor, grabberColor };
}
