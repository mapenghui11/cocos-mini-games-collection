import { _decorator, Collider2D, Component, Contact2DType, director, IPhysics2DContact, Label, Node, Tween, Vec3 } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('starController')
export class starController extends Component {

    speed: number = 800;

    start() {
        let starNum = director.getScene().getChildByPath('Canvas/emptyNode/Camera/starContainer/Label')

        let collider = this.node.getComponent(Collider2D);
        collider.on(Contact2DType.BEGIN_CONTACT, (hero_collier: Collider2D, box_collier: Collider2D, contact: IPhysics2DContact | null) => {
            if (box_collier.tag === 1) {
                this.scheduleOnce(() => {
                    this.node.destroy();
                    let curStarNum = parseInt(starNum.getComponent(Label).string) + 1
                    starNum.getComponent(Label).string = curStarNum.toString()
                }, 0);
            }
        }, this);

        director.on("gameOver", () => {
            this.scheduleOnce(() => {
                if (this.node) {
                    this.node.destroy();
                }
            }, 0)
        })

        director.on("userMagnet", () => {
            let hero = director.getScene().getChildByPath('Canvas/hero')

            let distance = Vec3.distance(this.node.position, hero.position)
            if (distance < 1500) {
                let tween = new Tween(this.node);
                tween.to(distance/this.speed, {position: hero.position}).start()
            }
        })
    }

    update(deltaTime: number) {

    }
}


