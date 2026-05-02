import { _decorator, Component, director, Label, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('buttonEvent')
export class buttonEvent extends Component {

    revive() {
        let reviveNum = sys.localStorage.getItem('game048-reviveNum')
        let coinNum = sys.localStorage.getItem('game048-coinNum')
        let curLevel = sys.localStorage.getItem('game048-curLevel')

        if (reviveNum > 0) {
            
            sys.localStorage.setItem('game048-reviveNum', parseInt(reviveNum) - 1)
            this.reviveSuccess(curLevel)

        } else if (coinNum >= 10) {

            sys.localStorage.setItem('game048-coinNum', parseInt(coinNum) - 10)
            this.reviveSuccess(curLevel)

        } else {
            this.reviveFail()
        }
    }

    back() {
        let curLevel = sys.localStorage.getItem('game048-curLevel')
        let highestScore = sys.localStorage.getItem('game048-highestScore')

        let isPermanentArchive = sys.localStorage.getItem('game048-isPermanentArchive')
        let archiveNum = sys.localStorage.getItem('game048-archiveNum')

        // 保存进度
        if ((isPermanentArchive || archiveNum > 0) && curLevel > highestScore) {
            sys.localStorage.setItem('game048-curSchedule', curLevel)
            if (archiveNum > 0) {
                sys.localStorage.setItem('game048-archiveNum', parseInt(archiveNum) - 1)
            }
        }

        // 顯示最高分
        if (highestScore < curLevel) {
            sys.localStorage.setItem('game048-highestScore', curLevel)
            highestScore = sys.localStorage.getItem('game048-highestScore')
        }

        let scoreLabel = director.getScene().getChildByPath('Canvas/gameOverPopup/highestScore/Label')
        scoreLabel.getComponent(Label).string = `${highestScore}`

        director.getScene().getChildByPath('Canvas/reviveBg').active = false
        director.getScene().getChildByPath('Canvas/gameOverPopup').active = true
    }

    exit() {
        director.loadScene('mainPage')
    }

    reviveSuccess(curLevel: number) {
        director.loadScene(`game${curLevel}`, () => {

            let reviveSuccess = director.getScene().getChildByPath('Canvas/reviveSuccess')
            reviveSuccess.active = true;
            this.scheduleOnce(() => {
                reviveSuccess.active = false;
            }, 1)
        })
    }

    reviveFail() {
        let reviveFail = director.getScene().getChildByPath('Canvas/reviveFail')
        reviveFail.active = true;
        this.scheduleOnce(() => {
            reviveFail.active = false;
        }, 1)
    }

}

