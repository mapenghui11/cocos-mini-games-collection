import { _decorator, Component, director, Label, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('buttonEvent')
export class buttonEvent extends Component {

    @property(Label)
    highestScoreLabel: Label = null;

    start() {
        // sys.localStorage.clear()
        // sys.localStorage.setItem('game045-starNum', 1000)

        let highestScore = sys.localStorage.getItem('game045-highestScore')
        if (highestScore === null) {
            sys.localStorage.setItem('game045-highestScore', 0)
            highestScore = sys.localStorage.getItem('game045-highestScore')
        }
        this.highestScoreLabel.string = `最高分：${highestScore}`

        let isShowTutorial = sys.localStorage.getItem('game045-isShowTutorial')
        if (isShowTutorial === null) {
            sys.localStorage.setItem('game045-isShowTutorial', 1)
            isShowTutorial = sys.localStorage.getItem('game045-isShowTutorial')
        }
        if (parseInt(isShowTutorial) === 0) {
            this.closeTutorial()
        }

        let starNum = sys.localStorage.getItem('game045-starNum')
        if (starNum === null) {
            sys.localStorage.setItem('game045-starNum', 0)
        }

        let unlockRole = sys.localStorage.getItem('game045-unlockRole')
        if (unlockRole === null) {
            unlockRole = [1]
            sys.localStorage.setItem("game045-unlockRole", JSON.stringify(unlockRole))
        }

        let curRole = sys.localStorage.getItem('game045-curRole')
        if (curRole === null) {
            sys.localStorage.setItem('game045-curRole', 1)
        }
    }
    
    startGame() {
        director.loadScene('game')
    }

    shop() {
        director.loadScene('market')
    }

    closeTutorial() {
        let open = director.getScene().getChildByPath('Canvas/showTutorial/open')
        let close = director.getScene().getChildByPath('Canvas/showTutorial/close')
        open.active = false
        close.active = true
        sys.localStorage.setItem('game045-isShowTutorial', 0)
    }

    showTutorial() {
        let open = director.getScene().getChildByPath('Canvas/showTutorial/open')
        let close = director.getScene().getChildByPath('Canvas/showTutorial/close')
        open.active = true
        close.active = false
        sys.localStorage.setItem('game045-isShowTutorial', 1)
    }

    showIntroduce() {
        let introduce = director.getScene().getChildByPath('Canvas/introduce')
        let introduceBg = director.getScene().getChildByPath('Canvas/introduceBg')
        introduce.active = true
        introduceBg.active = true
    }

    closeIntroduce() {
        let introduce = director.getScene().getChildByPath('Canvas/introduce')
        let introduceBg = director.getScene().getChildByPath('Canvas/introduceBg')
        introduce.active = false
        introduceBg.active = false
    }


}

