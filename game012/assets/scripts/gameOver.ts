import { _decorator, Component, director, Label, Node, ProgressBar, sys } from 'cc';
import { heroController } from './heroController';
import { enemyManager } from './enemyManager';
const { ccclass, property } = _decorator;

@ccclass('gameOver')
export class gameOver extends Component {

    @property(Node)
    hero: Node = null

    @property(Label)
    goldNumLabel: Label = null;

    @property(Label)
    killNumLabel: Label = null;

    @property(Node)
    enemyManager: Node = null;

    @property(ProgressBar)
    heroHpContainer: ProgressBar = null;

    playAgainButton() {

        this.settlement()

        director.loadScene('game')
    }

    backHomeButton() {

        this.settlement()

        director.loadScene('mainMenu')

    }

    settlement() {
        let goldNum = sys.localStorage.getItem('game012-goldNum')
        let scoreList = sys.localStorage.getItem('game012-scoreList')

        if (goldNum === null) {
            goldNum = 0
            sys.localStorage.setItem('game012-goldNum', 0)
        }

        let newGoldNum = parseInt(goldNum) + parseInt(this.goldNumLabel.string)
        sys.localStorage.setItem('game012-goldNum', newGoldNum)

        if (scoreList === null) {
            scoreList = JSON.stringify([0, 0, 0]);
            sys.localStorage.setItem('game012-scoreList', scoreList)
        }

        scoreList = JSON.parse(scoreList);
        scoreList.sort((a, b) => b - a);

        let killNum = parseInt(this.killNumLabel.string);

        for (let i = 0; i < scoreList.length; i++) {
            if (killNum > parseInt(scoreList[i])) {
                scoreList.splice(i, 0, killNum);
                scoreList.pop();
                sys.localStorage.setItem('game012-scoreList', JSON.stringify(scoreList));
                break;
            }
        }

        console.log(scoreList)
    }

    reviveButton() {

        let goldNum = sys.localStorage.getItem('game012-goldNum')
        if (goldNum === null) {
            goldNum = 0
            sys.localStorage.setItem('game012-goldNum', 0)
        }

        if (goldNum >= 100) {
            // 回复血量, 将血槽回满
            this.hero.getComponent(heroController).heroHp = 100
            this.heroHpContainer.progress = this.hero.getComponent(heroController).heroHp / 100

            director.emit('heroRevive')

            let newGoldNum = goldNum - 100
            sys.localStorage.setItem('game012-goldNum', newGoldNum)

            let reviveSuccess = director.getScene().getChildByPath('Canvas/reviveSuccess')
            reviveSuccess.active = true
            this.scheduleOnce(() => {
                reviveSuccess.active = false
            }, 1)

        } else if (parseInt(this.goldNumLabel.string) >= 100) {

            this.hero.getComponent(heroController).heroHp = 100
            this.heroHpContainer.progress = this.hero.getComponent(heroController).heroHp / 100

            director.emit('heroRevive')

            this.enemyManager.getComponent(enemyManager).goldNum = parseInt(this.goldNumLabel.string) - 100
            this.goldNumLabel.string = this.enemyManager.getComponent(enemyManager).goldNum.toString()

            let reviveSuccess = director.getScene().getChildByPath('Canvas/reviveSuccess')
            reviveSuccess.active = true
            this.scheduleOnce(() => {
                reviveSuccess.active = false
            }, 1)
        }
        else {
            let reviveFail = director.getScene().getChildByPath('Canvas/reviveFail')
            reviveFail.active = true
            this.scheduleOnce(() => {
                reviveFail.active = false
            }, 1)
        }
    }
}


