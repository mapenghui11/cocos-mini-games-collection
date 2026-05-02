import { _decorator, Collider2D, Component, Contact2DType, director, IPhysics2DContact, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('diamondController')
export class diamondController extends Component {
    speed: number = 300;

    isMapsMove: boolean = true;

    isGameOver: boolean = false;

    onLoad() {
        let curLevel = sys.localStorage.getItem('game041-curLevel')
        for (let i = 1; i < 4; i++) {
            if (i * 3 === curLevel) {
                this.speed = (i + 2) * 100
            }
        }
    }

    start() {
        director.on('isMapsMove', (result: boolean) => {
            this.isMapsMove = result
        }, this)    
    }

    update(deltaTime: number) {
        if (this.isMapsMove) {
            let curPos = this.node.position;
            this.node.setPosition(curPos.x - this.speed * deltaTime, curPos.y);
            if (curPos.x < -380) {
                this.node.destroy();
            }
        }
    }
}
