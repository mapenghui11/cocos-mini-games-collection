import { _decorator, Component, director, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('PipeController')
export class PipeController extends Component {
    // @property
    speed: number = 120;

    width: number = 284;

    isBirdDie: boolean = false;

    isStartGame: boolean = false;

    start() {
        director.on('bird_die', this.onBirdDie, this);
        director.on('start_game', this.onStartGame, this)
    }

    onBirdDie() {
        this.isBirdDie = true;
    }

    onStartGame() {
        this.isStartGame = true;
    }

    update(deltaTime: number) {
        if (this.isStartGame && !this.isBirdDie) {
            for (let pipe of this.node.children) {
                let curPos = pipe.position;
                pipe.setPosition(curPos.x - this.speed * deltaTime, curPos.y);
                if (curPos.x < -this.width) {
                    pipe.setPosition(curPos.x + this.width * 2, Math.random() * (-284 + 530) - 530);
                }
            } 
        }
    }
}


