import { _decorator, Collider2D, Component, Contact2DType, director, IPhysics2DContact, Node, RigidBody2D, Vec2 } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('attackPrefabController')
export class attackPrefabController extends Component {

    shootSpeed: number = 80;

    canAttack: boolean = true;

    start() {
        let collider = this.node.getComponent(Collider2D)
        collider.on(Contact2DType.BEGIN_CONTACT, this.onBeginContact, this)

        let angleInDegrees = this.node.eulerAngles.z;

        let angleInRadians = angleInDegrees * Math.PI / 180;

        let velocityX = Math.cos(angleInRadians);
        let velocityY = Math.sin(angleInRadians);

        let velocity: Vec2 = new Vec2(velocityX, velocityY).multiplyScalar(this.shootSpeed);

        this.node.getComponent(RigidBody2D).linearVelocity = velocity;
    }


    onBeginContact(hero_collier: Collider2D, box_collier: Collider2D, contact: IPhysics2DContact | null) {
        
        if (this.canAttack) {
            this.scheduleOnce(() => {
                if (box_collier.tag < 4) {
                    director.emit('killEnemy');
                    this.node.destroy();
                }
            });
            this.canAttack = false;
            this.scheduleOnce(() => {
                this.canAttack = true;
            }, 0.5);  
        }
    }

    update(deltaTime: number) {
        
    }
}

