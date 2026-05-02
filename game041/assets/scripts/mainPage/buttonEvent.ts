import { _decorator, Component, director, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('buttonEvent')
export class buttonEvent extends Component {

    startGame() {
        let curLevel = parseInt(sys.localStorage.getItem('game041-curLevel'))
        director.loadScene(`game${curLevel}`)
    }

    buyRole() {
        director.loadScene('buyRole')
    }
}

