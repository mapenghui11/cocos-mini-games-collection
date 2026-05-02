import { _decorator, Component, director, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('gameOverManager')
export class gameOverManager extends Component {

    start() {
        director.on('game_result_win', this.showWinPopup, this)
        director.on('game_result_fail', this.showFailPopup, this)
    }

    showWinPopup() {
        let winPopup = director.getScene().getChildByPath('Canvas/winPopup')
        if (winPopup) {
            winPopup.active = true;
        }
    }

    showFailPopup() {
        let failPopup = director.getScene().getChildByPath('Canvas/failPopup')
        if (failPopup) {
            failPopup.active = true;
        }
    }
}


