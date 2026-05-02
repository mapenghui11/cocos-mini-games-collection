import { _decorator, Animation, Collider2D, Component, Contact2DType, director, IPhysics2DContact, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('enemy3Controller')
export class enemy3Controller extends Component {

    isEnemyPlayAni: boolean = false

    start() {

        let collider = this.node.getComponent(Collider2D)
        let animation = this.node.getComponent(Animation)

        collider.on(Contact2DType.BEGIN_CONTACT, this.onBeginContact, this)
        
        let role = director.getScene().getChildByPath('Canvas/role')

        this.schedule(() => {
            if (!this.isEnemyPlayAni && Math.abs((this.node.position.x + 1080) - role.position.x) < 100) {
                this.isEnemyPlayAni = true
                animation.play('enemy3Attack')
                animation.once(Animation.EventType.FINISHED, () => {
                    director.emit('roleDie')
                    animation.play('enemy3Stand')
                }, this);
            }
        }, 0.2)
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

