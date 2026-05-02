import { _decorator, CircleCollider2D, Collider2D, Component, Contact2DType, director, IPhysics2DContact, PolygonCollider2D, Prefab} from 'cc';
const { ccclass, property } = _decorator;

@ccclass('attackManager')
export class attackManager extends Component {

    speed: number = 300;

    @property({ type: Prefab })
    attackPrefab: Prefab | null = null;

    start () {
        let collider = this.node.getComponent(CircleCollider2D);
        collider.on(Contact2DType.BEGIN_CONTACT, this.onBeginContact, this);
    }

    update(deltaTime: number) {
        let currentPos = this.node.position;

        this.node.setPosition(currentPos.x + this.speed * deltaTime, currentPos.y);

        if (currentPos.x > 300) {
            this.node.destroy();
        }
    }

    onBeginContact(hero_collier: CircleCollider2D, box_collier: Collider2D, contact: IPhysics2DContact | null) {
        if (box_collier.tag === 1) {
            this.scheduleOnce(() => {
                this.node.destroy();
            }, 0);
            director.emit('addScore');
        }
    }
}


