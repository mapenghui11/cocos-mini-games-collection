import { _decorator, BoxCollider2D, Collider2D, Component, Contact2DType, IPhysics2DContact, loader, Node, resources, SpriteFrame } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('EnemyControl')
export class EnemyControl extends Component {
    start() {
        let collider = this.node.getComponent(BoxCollider2D);
        collider.on(Contact2DType.BEGIN_CONTACT, this.onBeginContact, this);
    }

    onBeginContact(hero_collier: Collider2D, box_collier: Collider2D, contact: IPhysics2DContact | null) {
        this.enemyDie();
    }

    update(deltaTime: number) {
        let currentPos = this.node.position;

        this.node.setPosition(currentPos.x, currentPos.y - 300 * deltaTime);
        if (currentPos.y < -820) {
            this.node.destroy();
        }
    }

    enemyDie () {
        this.node.destroy();
        // 加载飞机爆炸图片
        // loader.loadRes("enemy0_die", SpriteFrame, function(err, res) {
        //     this.getComponent(SpriteFrame).spriteFrame = res;
        // });

        // resources.load("assets/resources/enemy0_die", SpriteFrame, (err, res) => {
        //     this.node.getComponent(cc.Sprite).spriteFrame = res;
        // });
    }
}


