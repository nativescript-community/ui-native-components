const OPACITY = 0.28;
const RADIUS_PER_DP = 1.6;

/**
 * The shadow of a capsule, as a layer: what is drawn is only the part outside of the shape (a layer shadow of a glass view would show through it as a grey fill).
 * The paths are built again only when the frame or the elevation changed.
 */
export class ElevationShadow {
    private shadow: CALayer;
    private drawn = '';

    /** @param name the name of the layer, to find it again in the layer tree */
    constructor(private readonly name: string) {}

    /** the layer, to order it among its siblings */
    get layer() {
        return this.shadow;
    }

    /**
     * @param host the layer the shadow goes in
     * @param frame the shape, in the coordinates of `host`
     * @param elevation the height of the shadow in dp, no shadow when 0
     * @param below the layer of `host` the shadow goes under (the first layer of `host` by default)
     */
    update(host: CALayer, frame: CGRect, elevation: number, below?: CALayer) {
        if (!(elevation > 0)) {
            this.remove();
            return;
        }
        const { origin, size } = frame;
        const key = `${origin.x},${origin.y},${size.width},${size.height},${elevation}`;
        if (this.shadow && this.shadow.superlayer === host && key === this.drawn) {
            return;
        }
        if (!this.shadow) {
            this.shadow = CALayer.layer();
            this.shadow.name = this.name;
        }
        if (this.shadow.superlayer !== host) {
            below ? host.insertSublayerBelow(this.shadow, below) : host.insertSublayerAtIndex(this.shadow, 0);
        }
        this.drawn = key;
        const { height, width } = size;
        const shape = UIBezierPath.bezierPathWithRoundedRectCornerRadius(CGRectMake(0, 0, width, height), Math.min(width, height) / 2);
        const outside = UIBezierPath.bezierPathWithRect(CGRectMake(-100, -100, width + 200, height + 200));
        outside.appendPath(shape);
        const mask = CAShapeLayer.layer();
        mask.path = outside.CGPath;
        mask.fillRule = 'even-odd';
        mask.frame = CGRectMake(0, 0, width, height);
        // a layer that is not the layer of a view animates what is set on it
        CATransaction.begin();
        CATransaction.setDisableActions(true);
        this.shadow.frame = frame;
        this.shadow.shadowColor = UIColor.blackColor.CGColor;
        this.shadow.shadowOpacity = OPACITY;
        this.shadow.shadowOffset = CGSizeMake(0, elevation);
        this.shadow.shadowRadius = elevation * RADIUS_PER_DP;
        this.shadow.shadowPath = shape.CGPath;
        this.shadow.mask = mask;
        CATransaction.commit();
    }

    remove() {
        this.shadow?.removeFromSuperlayer();
        this.shadow = undefined;
        this.drawn = '';
    }
}
