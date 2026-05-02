import { _decorator, Component, director, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('buttonEvent')
export class buttonEvent extends Component {

    backButton() {
        director.loadScene('startPage')
    }

    starMarket() {
        director.loadScene('starMarket')
    }

    skillMarket() {
        director.loadScene('skillMarket')
    }

    game1() {
        director.loadScene('game1') 
        sys.localStorage.setItem("game029-curLevel", 1)
    }

    game2() {
        director.loadScene('game1') 
        sys.localStorage.setItem("game029-curLevel", 2)
    }

    game3() {
        director.loadScene('game1') 
        sys.localStorage.setItem("game029-curLevel", 3)
    }

    game4() {
        director.loadScene('game1') 
        sys.localStorage.setItem("game029-curLevel", 4)
    }

    game5() {
        director.loadScene('game1') 
        sys.localStorage.setItem("game029-curLevel", 5)
    }
}

