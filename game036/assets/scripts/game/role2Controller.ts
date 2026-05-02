import { _decorator, Collider2D, Component, Contact2DType, director, Input, input, IPhysics2DContact, Node, RigidBody2D, Tween, Vec3 } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('role2Controller')
export class role2Controller extends Component {

    speed: number = 1000;

    targetDistance: number = 0;

    start() {
        director.on('role2Move', (targetDistance) => {
            this.targetDistance = targetDistance
            this.moveDown()
        })
    }

    moveDown() {
        if (this.node && this.node.position.y > -45) {
            let tween = new Tween(this.node);
            tween.to(400 / this.speed, { position: new Vec3(-220, -this.targetDistance, 0)}, {
                onComplete: () => {
                    this.moveUp() 
                },
            })
            tween.start();
        }
    }

    moveUp() {
        let tween = new Tween(this.node);
        tween.to(400 / this.speed, { position: new Vec3(-220, -40, 0) })
        tween.start();
    }
}

