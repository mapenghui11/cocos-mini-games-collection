import { _decorator, Billboard, Component, director, Node, Vec3 } from 'cc';
import { BirdController } from './BirdController';
const { ccclass, property } = _decorator;

@ccclass('BgController')
export class BgController extends Component {

    // @property
    speed: number = 10;

    width: number = 284;

    isBirdDie: boolean = false;

    isStartGame:boolean = false;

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
        // 如果点击了开始游戏, 且小鸟没有死亡, 移动场景
        if (this.isStartGame && !this.isBirdDie) {
            for (let bg of this.node.children) {
                let curPos = bg.position;
                bg.setPosition(curPos.x - this.speed * deltaTime, curPos.y);
                if (curPos.x < -this.width) {
                    bg.setPosition(curPos.x + this.width * 2, curPos.y);
                }
            }
        } else {
            // 在小鸟死亡时停止移动
            return;
        }
    }
    
}
