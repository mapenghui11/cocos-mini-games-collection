import { _decorator, BatchedSkinningModelComponent, BoxCollider2D, CircleCollider2D, Collider2D, Component, Contact2DType, director, find, instantiate, IPhysics2DContact, Label, macro, Node, Prefab } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('GoldenController')
export class GoldenController extends Component {

    speed: number = 140;

    width: number = 284;

    isBirdDie: boolean = false;

    isStartGame: boolean = false;

    @property({ type: Prefab })
    public goldenPrefab: Prefab | null = null;

    onLoad() {
        // 在onLoad中监听:
        /*  如果预设体是在场景运行时动态实例化的，
            而监听器是在预设体实例化之前添加的，那么可能会导致监听器无法被正确调用, 
            所以要在onLoad中加载
        */
        director.on('golden_move', this.onStartGame, this);
    }

    start() {
        director.on('bird_die', this.onBirdDie, this);

        let collider = this.node.getComponent(CircleCollider2D);
        collider.on(Contact2DType.BEGIN_CONTACT, this.onBeginContact, this);
    }

    onBirdDie() {
        this.isBirdDie = true;
    }

    onStartGame() {
        this.isStartGame = true;
    }

    onBeginContact(hero_collier: Collider2D, box_collier: Collider2D, contact: IPhysics2DContact | null) {
        if (box_collier.tag === 0) {
            this.scheduleOnce(() => {
                this.node.destroy();
            }, 0);
        }
    }

    update(deltaTime: number) {
        if (this.isStartGame && !this.isBirdDie) {
            let curPos = this.node.position;
            this.node.setPosition(curPos.x - this.speed * deltaTime, curPos.y);
            if (curPos.x < -150) {
                this.node.destroy();
            }
        } else {
            return;
        }
    }
}


