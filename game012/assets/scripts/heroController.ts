import { _decorator, Collider, Component, Node, Contact2DType, Collider2D, ProgressBar, IPhysics2DContact, director, Button, Label, sys} from 'cc';
const { ccclass, property } = _decorator;

@ccclass('heroController')
export class heroController extends Component {

    heroHp: number = 100;

    @property(Node)
    failPopUp: Node = null;

    @property(ProgressBar)
    heroHpContainer: ProgressBar = null;

    // onLoad() {
    //     sys.localStorage.clear()
    // }

    start() {
        let collider = this.node.getComponent(Collider2D);
        collider.on(Contact2DType.BEGIN_CONTACT, this.onBeginContact, this);

        director.on('heroRevive', () => {
            this.failPopUp.active = false
        }, this)
    }

    onBeginContact(hero_collier: Collider2D, box_collier: Collider2D, contact: IPhysics2DContact | null) {
        if (box_collier.tag === 666) {
            this.heroHp -= 35
            this.heroHpContainer.progress = this.heroHp / 100
        }
        if (this.heroHp <= 0) {
            director.emit('enemyStopAttack')
            this.failPopUp.active = true;
        }
    }
}


