import { _decorator, Component, director, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('buttonEvent')

export class buttonEvent extends Component {

    backButton() {
        director.loadScene('mainPage')
    }

    marketButton() {
        director.loadScene('buySkill')
    }

    buyBall() {
        director.loadScene('ballMarket')
    }

    level1() {
        sys.localStorage.setItem('game036-curLevel', 1)
        director.loadScene('game')
    }

    level2() {
        sys.localStorage.setItem('game036-curLevel', 2)
        director.loadScene('game')
    }

    level3() {
        sys.localStorage.setItem('game036-curLevel', 3)
        director.loadScene('game')
    }

    level4() {
        sys.localStorage.setItem('game036-curLevel', 4)
        director.loadScene('game')
    }

    level5() {
        sys.localStorage.setItem('game036-curLevel', 5)
        director.loadScene('game')
    }
}

