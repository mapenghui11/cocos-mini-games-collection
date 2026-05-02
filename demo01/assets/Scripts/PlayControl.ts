import { _decorator, Component, director, EventTouch, Input, input, instantiate, macro, Prefab, Vec3, log, find, BoxCollider2D, Contact2DType, Collider2D, IPhysics2DContact, EventMouse} from 'cc';
const { ccclass, property } = _decorator;

@ccclass('PlayControl')
export class PlayControl extends Component {

    @property({ type: Prefab })
    public BulletPrefab: Prefab | null = null;

    start() {
        input.on(Input.EventType.MOUSE_MOVE, this.onMouseMove, this);

        // 定义一个计时器, 每隔0.3秒执行回调函数的内容
        this.schedule(() => {

            // 创建子弹
            let bullet = instantiate(this.BulletPrefab);
            // 设置父节点
            bullet.setParent(find('Canvas'));
            // 设置子弹位置
            let currentPos = this.node.position;
            bullet.setPosition(currentPos.x, currentPos.y + 80);

            console.log('打出子弹');

        }, 0.1, macro.REPEAT_FOREVER, 0);

        // 开启碰撞检测
        let collider = this.node.getComponent(BoxCollider2D);
        collider.on(Contact2DType.BEGIN_CONTACT, this.onBeginContact, this);

    }

    onBeginContact(hero_collier:Collider2D,box_collier:Collider2D,contact:IPhysics2DContact | null) {
        this.node.destroy();
    }

    update(deltaTime: number) {

    }

    onMouseMove(event: EventMouse) {
        console.log('鼠标点击');
        let mousePos = new Vec3(event.getLocationX(), event.getLocationY(),);

        this.node.setWorldPosition(mousePos);
    }


}


