import { _decorator, Component, director, Label, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('showAssets')
export class showAssets extends Component {

    @property(Label)
    starNumLabel: Label = null;

    onLoad() {
        let starNum = sys.localStorage.getItem("game029-starNum")
        let unlockedRole = sys.localStorage.getItem("game029-unlockedRole")
        if (starNum === null) {
            sys.localStorage.setItem("game029-starNum", 0)
            starNum = sys.localStorage.getItem("game029-starNum")
        }
        if (unlockedRole === null) {
            let unlockedRoleArr = [1]
            sys.localStorage.setItem("game029-unlockedRole", JSON.stringify(unlockedRoleArr))
            unlockedRole = sys.localStorage.getItem("game029-unlockedRole")
        }

        this.starNumLabel.string = `${starNum}`

        for (let i = 2; i < 10; i++) {
            if (unlockedRole.includes(i)) {
                let lockedRole = director.getScene().getChildByPath(`Canvas/allLockedRole/role${i}`)
                lockedRole.active = false
            }
        }
    }

    update(deltaTime: number) {
        
    }
}

