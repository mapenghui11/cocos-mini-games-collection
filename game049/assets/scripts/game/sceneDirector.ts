import { _decorator, Button, Component, director, Label, Node, ProgressBar, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('sceneDirector')
export class sceneDirector extends Component {

    timerLabel: Label = null;

    time: number = 30;

    totalTime: number = 0

    interval: number = 1;

    onLoad() {

        let curLevel = parseInt(sys.localStorage.getItem('game049-curLevel'))

        if (curLevel === 2) {
            this.time = 30
        } else if (curLevel === 3) {
            this.time = 40
        } else if (curLevel === 4) {
            this.time = 50
        } else if (curLevel === 5) {
            this.time = 60
        }
        
        this.totalTime = this.time
    }

    start() {
        this.timerLabel = director.getScene().getChildByPath('Canvas/timerLabel').getComponent(Label)

        this.schedule(this.updateTimer, this.interval);

        for (let i = 1; i < 5; i++) {
            let skillNum = sys.localStorage.getItem(`game049-skill${i}Num`)
            let skillLabel = director.getScene().getChildByPath(`Canvas/allSkillButton/skill${i}/Label`).getComponent(Label)
            skillLabel.string = skillNum
        }

        director.on('reviveSuccess', () => {

            // 恢复体力
            director.emit('restorePhysical', 1)

            // 关闭复活弹窗
            director.getScene().getChildByPath('Canvas/revive').active = false
            // 显示复活成功弹窗
            let reviveSuccessPopup = director.getScene().getChildByPath('Canvas/reviveSuccess')
            reviveSuccessPopup.active = true
            this.scheduleOnce(() => {
                reviveSuccessPopup.active = false
            }, 1)
            // 重新启动按钮监听
            this.buttonOnClick(true)
            // 重新开始计时
            this.time = this.totalTime;
            this.schedule(this.updateTimer, this.interval);
        }, this)

        director.on('gameOver', (result: string) => {
            this.gameOver(`${result}`)
        }, this)
    }


    updateTimer() {
        this.time -= this.interval;
        this.timerLabel.string = `${this.time.toFixed(0)}s`;
        if (this.time === 0) {
            this.unschedule(this.updateTimer);
            this.gameOver('revive')
        }
    }

    buttonOnClick(allowClick: boolean) {

        let allSkillButton = director.getScene().getChildByPath('Canvas/allSkillButton')
        let allControlButton = director.getScene().getChildByPath('Canvas/allControlButton')

        allSkillButton.children.forEach((child) => {
            child.getComponent(Button).interactable = allowClick
        });

        allControlButton.children.forEach((child) => {
            child.getComponent(Button).interactable = allowClick
        });
    }

    gameOver(result: string) {

        if (result === 'success') {
            let passTimeLabel = director.getScene().getChildByPath('Canvas/success/passTimeLabel/Label').getComponent(Label)
            passTimeLabel.string = `${this.totalTime - this.time}`

            let curLevel = parseInt(sys.localStorage.getItem("game049-curLevel"))
            let nextLevel = curLevel + 1
            // 解锁下一关卡
            let unlockLevel = sys.localStorage.getItem("game049-unlockLevel")
            if (!unlockLevel.includes(nextLevel)) {
                let unlockLevelsArr = JSON.parse(unlockLevel)
                unlockLevelsArr.push(nextLevel)
                sys.localStorage.setItem('game049-unlockLevel', JSON.stringify(unlockLevelsArr))
            }
            // 保存获得的钻石
            let diamondNum = sys.localStorage.getItem('game049-diamondNum')
            sys.localStorage.setItem('game049-diamondNum', parseInt(diamondNum) + curLevel * 2)
        }

        if (result === 'revive') {
            let skillNumber = sys.localStorage.getItem('game049-skill5Num')

            let revivePropsNum = director.getScene().getChildByPath('Canvas/revive/revivePropsNum/Label').getComponent(Label)
            revivePropsNum.string = skillNumber
        }

        // 取消全部按钮的监听
        this.buttonOnClick(false)
        // 取消定时器
        this.unschedule(this.updateTimer);
        director.getScene().getChildByPath(`Canvas/${result}`).active = true


    }


    // 恢复体力
    restorePhysical() {
        let physicalBar = director.getScene().getChildByPath('Canvas/physicalBar').getComponent(ProgressBar)
        if (physicalBar.progress * 100 === 100) {
            return
        }

        let skillNum = sys.localStorage.getItem("game049-skill1Num")
        if (skillNum > 0 && this.time !== 0) {

            director.emit('restorePhysical', 0)

            sys.localStorage.setItem("game049-skill1Num", parseInt(skillNum) - 1)

            let skillLabel = director.getScene().getChildByPath(`Canvas/allSkillButton/skill1/Label`).getComponent(Label)
            skillLabel.string = sys.localStorage.getItem("game049-skill1Num")
        }
    }

    // 恢复全部体力
    restoreAllPhysical() {
        let physicalBar = director.getScene().getChildByPath('Canvas/physicalBar').getComponent(ProgressBar)
        if (physicalBar.progress * 100 === 100) {
            return
        }

        let skillNum = sys.localStorage.getItem("game049-skill2Num")
        if (skillNum > 0 && this.time !== 0) {

            director.emit('restorePhysical', 1)

            sys.localStorage.setItem("game049-skill2Num", parseInt(skillNum) - 1)

            let skillLabel = director.getScene().getChildByPath(`Canvas/allSkillButton/skill2/Label`).getComponent(Label)
            skillLabel.string = sys.localStorage.getItem("game049-skill2Num")
        }
    }

    // 延时道具的点击事件
    extensionTime() {

        let skillNum = sys.localStorage.getItem("game049-skill3Num")
        if (skillNum > 0 && this.time !== 0) {
            this.time += 30
            sys.localStorage.setItem("game049-skill3Num", parseInt(skillNum) - 1)

            let skillLabel = director.getScene().getChildByPath(`Canvas/allSkillButton/skill3/Label`).getComponent(Label)
            skillLabel.string = sys.localStorage.getItem("game049-skill3Num")
        }
    }

    // 不限时道具的点击事件
    noTimeLimit() {
        let skillButton = director.getScene().getChildByPath('Canvas/allSkillButton/skill4').getComponent(Button)
        skillButton.interactable = false

        let skillNum = sys.localStorage.getItem("game049-skill4Num")
        if (skillNum > 0 && this.time !== 0) {

            this.unschedule(this.updateTimer);
            director.getScene().getChildByPath('Canvas/timerLabel').active = false

            sys.localStorage.setItem("game049-skill4Num", parseInt(skillNum) - 1)

            let skillLabel = director.getScene().getChildByPath(`Canvas/allSkillButton/skill4/Label`).getComponent(Label)
            skillLabel.string = sys.localStorage.getItem("game049-skill4Num")
        }
    }



}

