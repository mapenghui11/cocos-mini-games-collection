import { _decorator, Button, Component, DirectionalLight, director, Label, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('getAllAssets')
export class getAllAssets extends Component {

    @property(Label)
    keyNumLabel: Label = null;

    @property(Label)
    killNumLabel: Label = null;

    @property(Button)
    map2: Button = null;

    @property(Button)
    map3: Button = null;

    @property(Button)
    map4: Button = null;

    onLoad() {

        // sys.localStorage.clear()

        let allkeyNum = sys.localStorage.getItem('mph004-keyNum')
        let allkillNum = sys.localStorage.getItem('mph004-killNum')
        let alllockedMap = sys.localStorage.getItem('mph004-lockedMap')

        if (allkeyNum === null) {
            allkeyNum = 0
            sys.localStorage.setItem('mph004-keyNum', allkeyNum)
        }
        if (allkillNum === null) {
            allkillNum = 0
            sys.localStorage.setItem('mph004-killNum', allkillNum)
        }
        if (alllockedMap === null) {
            alllockedMap = ['1']
            sys.localStorage.setItem('mph004-lockedMap', JSON.stringify(alllockedMap))
        }

        this.keyNumLabel.string = allkeyNum.toString()
        this.killNumLabel.string = allkillNum.toString()

        // 如果击杀数量大于100, 且已解锁地图不包括2
        if (!alllockedMap.includes('2')) {
            if (allkillNum > 100) {
                let alllockedMapArray = JSON.parse(alllockedMap)
                alllockedMapArray.push("2");
                sys.localStorage.setItem('mph004-lockedMap', JSON.stringify(alllockedMapArray))
            }
        } else {
            this.map2.interactable = true;
        }

        if (!alllockedMap.includes('3')) {
            if (allkillNum > 300) {
                let alllockedMapArray = JSON.parse(alllockedMap)
                alllockedMapArray.push("3");
                sys.localStorage.setItem('mph004-lockedMap', JSON.stringify(alllockedMapArray))
            }
        } else {
            this.map3.interactable = true;
        }

        if (!alllockedMap.includes('4')) {
            if (allkillNum > 600) {
                let alllockedMapArray = JSON.parse(alllockedMap)
                alllockedMapArray.push("4");
                sys.localStorage.setItem('mph004-lockedMap', JSON.stringify(alllockedMapArray))
            }
        } else {
            this.map4.interactable = true;
        }
    }
}


