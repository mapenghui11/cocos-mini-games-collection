import { _decorator, Component, director, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('LandController')
export class LandController extends Component {
    // @property
    speed: number = 120;

    width: number = 284;

    isBirdDie: boolean = false;

    isStartGame: boolean = false;

    onLoad() {
        console.log('改变地面层级')
        this.node.setSiblingIndex(2);
    }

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
            for (let land of this.node.children) {
                let curPos = land.position;
                land.setPosition(curPos.x - this.speed * deltaTime, curPos.y);
                if (curPos.x < -780) {
                    land.setPosition(curPos.x + 1770, curPos.y);
                }
            } 
        }
    }


}

