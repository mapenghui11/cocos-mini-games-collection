import { _decorator, Button, Component, director, Node, sys } from 'cc';
import { GlobalManager } from '../GlobalManager';
const { ccclass, property } = _decorator;

@ccclass('buttonEvent')
export class buttonEvent extends Component {

    @property(Node)
    settlementBg: Node = null;

    @property(Node)
    reviveSuccessPopup: Node = null;

    @property(Node)
    reviveFailPopup: Node = null;

    @property(Node)
    buySuccessPopup: Node = null;

    @property(Node)
    tutorialBg: Node = null;

    @property(Button)
    startGameButton: Button = null;

    @property(Button)
    skillButton: Button = null;

    @property(Button)
    buySkillButton: Button = null;

    start() {
        let isShowTutorial = sys.localStorage.getItem('game045-isShowTutorial')
        if (parseInt(isShowTutorial) === 0) {
            this.tutorialBg.active = false
            GlobalManager.getInstance().isMapMove = true;
        }
    }

    // 技能按钮
    skillButtonOnClick() {
        director.emit('useSkill')
    }

    restartButton() {
        this.settlementBg.active = false
        director.loadScene('game')
    }

    backButton() {
        director.loadScene('mainPage')
    }

    reviveButton() {
        let starNum = parseInt(sys.localStorage.getItem('game045-starNum'))
        if (starNum >= 20) {
            sys.localStorage.setItem('game045-starNum', starNum - 20)

            this.settlementBg.active = false
            GlobalManager.getInstance().isMapMove = true;

            director.emit('revive')
            this.reviveSuccessPopup.active = true
            this.scheduleOnce(() => {
                this.reviveSuccessPopup.active = false
            }, 1)
        } else {
            this.reviveFailPopup.active = true
            this.scheduleOnce(() => {
                this.reviveFailPopup.active = false
            }, 1)
        }
    }

    startGame() {
        this.tutorialBg.active = false
        GlobalManager.getInstance().isMapMove = true;
    }

    buySkill() {
        let starNum = parseInt(sys.localStorage.getItem('game045-starNum'))
        if (starNum >= 10) {
            sys.localStorage.setItem('game045-starNum', starNum - 10)

            this.buySuccessPopup.active = true
            this.scheduleOnce(() => {
                this.buySuccessPopup.active = false
            }, 1)

            this.skillButton.interactable = true
            this.buySkillButton.interactable = false
        } else {
            this.reviveFailPopup.active = true
            this.scheduleOnce(() => {
                this.reviveFailPopup.active = false
            }, 1)
        }
    }
}

