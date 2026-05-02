import { _decorator, Component, director, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('buttonEvent')
export class buttonEvent extends Component {

    start() {
        let curLevel = sys.localStorage.getItem('game040-curLevel')
        if (curLevel === null) {
            sys.localStorage.setItem('game040-curLevel', 1)
            curLevel = sys.localStorage.getItem('game040-curLevel')
        }
    }

    backButton() {
        director.loadScene('startGame')
    }

    buyCoinButton() {
        director.loadScene('buyCoin')
    }

    buySkillButton() {
        director.loadScene('buySkill')
    }

    game1() {
        sys.localStorage.setItem('game040-curLevel', 1)
        director.loadScene('game')
    }

    game2() {
        sys.localStorage.setItem('game040-curLevel', 2)
        director.loadScene('game')
    }

    game3() {
        sys.localStorage.setItem('game040-curLevel', 3)
        director.loadScene('game')
    }

    game4() {
        sys.localStorage.setItem('game040-curLevel', 4)
        director.loadScene('game')
    }

    game5() {
        sys.localStorage.setItem('game040-curLevel', 5)
        director.loadScene('game')
    }
}

