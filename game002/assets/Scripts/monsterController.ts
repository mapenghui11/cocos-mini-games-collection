import { _decorator, CircleCollider2D, Collider2D, Component, Contact2DType, director, IPhysics2DContact, Label, Node, PolygonCollider2D } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('monsterController')
export class monsterController extends Component {

    speed:number = 100;

    isBirdDie: boolean = false;

    isStartGame: boolean = false;

    onLoad() {
        director.on('golden_move', this.onStartGame, this);
    }

    start() {
        director.on('bird_die', this.onBirdDie, this);

        let collider = this.node.getComponent(CircleCollider2D);
        collider.on(Contact2DType.BEGIN_CONTACT, this.onBeginContact, this);
    }

    onStartGame() {
        this.isStartGame = true;
    }

    onBirdDie() {
        this.isBirdDie = true;
    }
 
    onBeginContact(hero_collier: Collider2D, box_collier: Collider2D, contact: IPhysics2DContact | null) {
        if (box_collier.tag === 11) {
            // director.emit('addScore');
            this.scheduleOnce(() => {
                this.node.destroy();
            }, 0);
        }
    }
 
    update(deltaTime: number) {
        if (this.isStartGame && !this.isBirdDie) {
            let currentPos = this.node.position;

            console.log(this.speed)
    
            this.node.setPosition(currentPos.x - this.speed * deltaTime, currentPos.y);
            if (currentPos.y < -220) {
                this.node.destroy();
            }
        }
    }
 
}


