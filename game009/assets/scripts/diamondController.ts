import { _decorator, Collider2D, Component, Contact2DType, director, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('diamondController')
export class diamondController extends Component {

    start() {
        let collider = this.node.getComponent(Collider2D);
        collider.on(Contact2DType.BEGIN_CONTACT, this.onBeginContact, this);
    }

    onBeginContact(box_collier: Collider2D) {
        this.scheduleOnce(() => {
            this.node.destroy();
            director.emit('addDiamond')
        }, 0);

    }
}


