/**
 * iOS only: the shadow of a capsule, as a layer under a glass or blur view. Only what is outside of the shape is drawn.
 * The paths are built again only when the frame or the elevation changed.
 */
export declare class ElevationShadow {
    /** @param name the name of the layer, to find it again in the layer tree */
    constructor(name: string);
    /** the layer, to order it among its siblings */
    readonly layer: CALayer;
    /**
     * @param host the layer the shadow goes in
     * @param frame the shape, in the coordinates of `host`
     * @param elevation the height of the shadow in dp, no shadow when 0
     * @param below the layer of `host` the shadow goes under (the first layer of `host` by default)
     */
    update(host: CALayer, frame: CGRect, elevation: number, below?: CALayer): void;
    remove(): void;
}
