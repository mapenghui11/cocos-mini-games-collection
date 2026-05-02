import { _decorator, Component, director, Label, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('initData')
export class initData extends Component {

    @property(Label)
    goldNumLabel: Label = null;

    skillPoint: Array<number> = [100, 110, 120, 130, 140, 150, 160, 170, 180, 190, 200]
    upgradePrice: Array<number> = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 110]

    onLoad() {
        // sys.localStorage.clear()

        // 显示金币数量
        let goldNum = sys.localStorage.getItem("game044-coinNum")
        this.goldNumLabel.string = `${goldNum}`

        for (let i = 1; i < 4; i++) {
            let skillIndex = sys.localStorage.getItem(`game044-skill${i}Index`)
            if (skillIndex === null) {
                sys.localStorage.setItem(`game044-skill${i}Index`, '0')
                skillIndex = sys.localStorage.getItem(`game044-skill${i}Index`)
            }

            let curSkillPoint = director.getScene().getChildByPath(`Canvas/skill${i}/curPoint`)
            let nextLevelSkillPoint = director.getScene().getChildByPath(`Canvas/skill${i}/upgradePoint`)
            let upgradeNum = director.getScene().getChildByPath(`Canvas/skill${i}/upgradeButton/upgradeNum`)

            curSkillPoint.getComponent(Label).string = `${this.skillPoint[skillIndex]} %`
            nextLevelSkillPoint.getComponent(Label).string = `${this.skillPoint[skillIndex] + 10} %`
            upgradeNum.getComponent(Label).string = `${this.upgradePrice[skillIndex]}`

            if (parseInt(skillIndex) === 10) {
                upgradeNum.getComponent(Label).string = ``
                nextLevelSkillPoint.getComponent(Label).string = `滿級`
            }
        }
    }

    update(deltaTime: number) {

    }
}

