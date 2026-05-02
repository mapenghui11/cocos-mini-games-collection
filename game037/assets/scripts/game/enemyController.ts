import { _decorator, Collider2D, Component, Contact2DType, director, IPhysics2DContact, Node, Tween, Vec3 } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('enemyController')
export class enemyController extends Component {

    patrolSpeed: number = 100;

    patrolRange: number = 80; 

    direction: number = 1;

    startPosition: Vec3 = new Vec3();

    role: Node = null;

    start() {
        this.startPosition = this.node.position.clone();
        this.direction = this.getRandom(1, 2) === 1 ? 1 : -1;

        this.role = director.getScene().getChildByPath('Canvas/role')
    }

    update(deltaTime: number) {

        let distance = Vec3.distance(this.node.position, this.role.position)
        
        if (distance > 80) {
            let pos = this.node.position
            let moveDistance = this.patrolSpeed * deltaTime * this.direction;
            this.node.setPosition(pos.x + moveDistance, pos.y);

            if (pos.x > this.startPosition.x + this.patrolRange) {
                this.node.setPosition(this.startPosition.x + this.patrolRange, pos.y)
                this.direction = -this.direction; 
            } else if (pos.x < this.startPosition.x - this.patrolRange) {
                this.node.setPosition(this.startPosition.x - this.patrolRange, pos.y)
                this.direction = -this.direction; 
            }
        } else if (distance < 50) {
            let rolePos = this.role.position
            let enemyPos = this.node.position
            if (rolePos.x > enemyPos.x) {
                this.node.setPosition(enemyPos.x - this.patrolSpeed * deltaTime, enemyPos.y)
            } else {
                this.node.setPosition(enemyPos.x + this.patrolSpeed * deltaTime, enemyPos.y)
            }
        }
    }

    getRandom(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }
}

