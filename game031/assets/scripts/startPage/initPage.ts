import { _decorator, Button, Component, director, Label, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('initPage')
export class initPage extends Component {

    @property(Label)
    goldNumLabel: Label = null;

    skillPoint: Array<number> = [100, 110, 120, 130, 140, 150, 160, 170, 180, 190, 200]
    upgradePrice: Array<number> = [30, 40, 50, 60, 70, 80, 90, 100, 110, 120, 130]

    onLoad() {
        // sys.localStorage.clear()
        // 显示角色等级
        let curLevel = sys.localStorage.getItem("game031-curLevel")
        if (curLevel === null) {
            sys.localStorage.setItem('game031-curLevel', '1')
            curLevel = sys.localStorage.getItem("game031-curLevel")
        }
        for (let i = 1; i < 6; i++) {
            if (parseInt(curLevel) === i) {
                let levelLabel = director.getScene().getChildByPath(`Canvas/allLevel/Lv_${i}`)
                levelLabel.active = true
            }
        }

        // 显示金币数量
        let goldNum = sys.localStorage.getItem("game031-goldNum")
        if (goldNum === null) {
            sys.localStorage.setItem('game031-goldNum', '0')
            goldNum = sys.localStorage.getItem("game031-goldNum")
        }
        this.goldNumLabel.string = `${goldNum}`

        for (let i = 1; i < 4; i++) {
            let skillIndex = sys.localStorage.getItem(`game031-skill${i}Index`)
            if (skillIndex === null) {
                sys.localStorage.setItem(`game031-skill${i}Index`, '0')
                skillIndex = sys.localStorage.getItem(`game031-skill${i}Index`)
            }

            let curSkillPoint = director.getScene().getChildByPath(`Canvas/skill${i}/curSkill${i}Point`)
            let upgradeNum = director.getScene().getChildByPath(`Canvas/skill${i}/upgradeButton/upgradeNum`)

            curSkillPoint.getComponent(Label).string = `${this.skillPoint[skillIndex]} %`
            if (parseInt(skillIndex) === 10) {
                upgradeNum.getComponent(Label).string = ``
            } else {
                upgradeNum.getComponent(Label).string = `${this.upgradePrice[skillIndex]}`
            }
        }
    }
}

