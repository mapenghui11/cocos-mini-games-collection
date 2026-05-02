import { _decorator, Collider2D, Component, Contact2DType, director, IPhysics2DContact, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('bombController')
export class bombController extends Component {
    // node: any;
    start() {
        let collider = this.node.getComponent(Collider2D);
        collider.on(Contact2DType.BEGIN_CONTACT, this.onBeginContact, this);

        director.on("gameOver", () => {
            this.scheduleOnce(() => {
                if (this.node) {
                    this.node.destroy();
                }
            }, 0)
        })
    }

    onBeginContact(hero_collier: Collider2D, box_collier: Collider2D, contact: IPhysics2DContact | null) {
        if (box_collier.tag === 1) {
            this.scheduleOnce(() => {
                this.node.destroy();
            }, 0);
        }
    }

    update(deltaTime: number) {
        
    }
}


