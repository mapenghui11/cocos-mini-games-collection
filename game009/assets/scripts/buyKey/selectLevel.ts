import { _decorator, Component, director, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('selectKey')
export class selectKey extends Component {

    onClick1() {
        this.selectLevel(1)
    }

    onClick2() {
        this.selectLevel(2)
    }

    onClick3() {
        this.selectLevel(3)
    }

    onClick4() {
        this.selectLevel(4)
    }

    onClick5() {
        this.selectLevel(5)
    }

    onClick6() {
        this.selectLevel(6)
    }

    onClick7() {
        this.selectLevel(7)
    }

    onClick8() {
        this.selectLevel(8)
    }

    onClick9() {
        this.selectLevel(9)
    }

    onClick10() {
        this.selectLevel(10)
    }

    onClick11() {
        this.selectLevel(11)
    }

    selectLevel(levelIndex: number) {
        let targetLevel = director.getScene().getChildByPath(`Canvas/selectLevel/level${levelIndex}`)
        let targetLevelCost = director.getScene().getChildByPath(`Canvas/allLevelCost/${levelIndex}`)

        targetLevel.active = true
        targetLevelCost.active = true
        
        for (let i = 1; i <= 11; i++) {
            if (i !== levelIndex) {
                let otherLevel = director.getScene().getChildByPath(`Canvas/selectLevel/level${i}`)
                let otherLevelCost = director.getScene().getChildByPath(`Canvas/allLevelCost/${i}`)
                otherLevel.active = false;
                otherLevelCost.active = false;
            }
        }
    }
}


