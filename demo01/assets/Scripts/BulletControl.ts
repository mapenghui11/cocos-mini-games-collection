import { _decorator, BoxCollider2D, Collider2D, Component, Contact2DType, IPhysics2DContact, Node, Prefab } from 'cc';
import { EnemyControl } from './EnemyControl';
const { ccclass, property } = _decorator;

@ccclass('BulletControl')
export class BulletControl extends Component {
    @property
    speed: number = 800;

    start() {
        let collider = this.node.getComponent(BoxCollider2D);
        collider.on(Contact2DType.BEGIN_CONTACT, this.onBeginContact, this);
    }

    update(deltaTime: number) {
        // 移动
        let currentPos = this.node.position;

        this.node.setPosition(currentPos.x, currentPos.y + this.speed * deltaTime);
        if (currentPos.y > 820) {
            this.node.destroy();
        }
    }

    onBeginContact(hero_collier: Collider2D, box_collier: Collider2D, contact: IPhysics2DContact | null) {
            this.node.destroy();
    }
}


