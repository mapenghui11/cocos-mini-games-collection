import { _decorator, Component, director, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('bgController')
export class bgController extends Component {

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
            for (let bg of this.node.children) {
                let currentPos = bg.position;
                bg.setPosition(currentPos.x - this.speed * deltaTime, currentPos.y);
                if (currentPos.x < -2294.5) {
                    bg.setPosition(5600, currentPos.y)
                }
            } 
        }
    }
}

