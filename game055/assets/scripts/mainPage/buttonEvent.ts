import { _decorator, Component, director, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('buttonEvent')
export class buttonEvent extends Component {

    mode1() {
        sys.localStorage.setItem('game055-curLevel', 0)
        director.loadScene('game')
    }

    mode2() {
        director.loadScene('selectLevel')
    }

    market() {
        director.loadScene('buyRole')
    }

}

