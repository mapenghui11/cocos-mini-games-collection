import { _decorator, Collider2D, Component, Contact2DType, director, IPhysics2DContact, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('enemy2Controller')
export class enemy2Controller extends Component {
    
    start() {
        let collider = this.node.getComponent(Collider2D)
        collider.on(Contact2DType.BEGIN_CONTACT, this.onBeginContact, this)

        let role = director.getScene().getChildByPath('Canvas/role')

        let checkPosition = () => {
            if ((role.position.x - (this.node.parent.position.x + 1080)) > 300) {
                director.emit('roleDie');
                this.unschedule(checkPosition);
            }
        };
        
        this.schedule(checkPosition, 2);
    }

    onBeginContact(hero_collier: Collider2D, box_collier: Collider2D, contact: IPhysics2DContact | null) {
        if (box_collier.tag === 4) {
            this.scheduleOnce(() => {
                this.node.destroy()
            }, 0.1)
        }
    }

    update(deltaTime: number) {
        
    }
}

