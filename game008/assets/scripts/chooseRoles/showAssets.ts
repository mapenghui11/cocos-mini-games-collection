import { _decorator, Button, Component, director, Label, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('showAssets')
export class showAssets extends Component {

    allDiamond: number = 0;

    @property(Label)
    showAllDiamond: Label = null;

    onLoad() {
        // sys.localStorage.clear()
        // sys.localStorage.setItem('mph003-diamondNum', 10000)
        // sys.localStorage.removeItem('mph003-diamondNum')

        this.allDiamond = sys.localStorage.getItem('mph003-diamondNum')
        let roleList = sys.localStorage.getItem('mph003-roleList')

        console.log('1', this.allDiamond)
        console.log('a', roleList)

        if (this.allDiamond === null) {
            this.allDiamond = 0;
            console.log('2', this.allDiamond)
            sys.localStorage.setItem('mph003-diamondNum', 0)
        }

        if (roleList === null) {
            roleList = []
            sys.localStorage.setItem('mph003-roleList', JSON.stringify(roleList))
            console.log('b', sys.localStorage.getItem('mph003-roleList'))
        }

        console.log(roleList)

        this.showAllDiamond.string = this.allDiamond.toString();

        JSON.parse(roleList).forEach(item => {
            this.unlockRole(item)
        });

        // sys.localStorage.clear()
        // sys.localStorage.removeItem('mph003-diamondNum')

    }

    unlockRole(roleIndex: string) {
        let curScene = director.getScene()

        // 改变ui按钮布局
        let buyButton = curScene.getChildByPath(`Canvas/allRoles/role${roleIndex}/buyButton${roleIndex}`)
        let chooseButton = curScene.getChildByPath(`Canvas/allRoles/role${roleIndex}/chooseButton${roleIndex}`)

        buyButton.active = false;
        chooseButton.getComponent(Button).interactable = true;
        chooseButton.setPosition(chooseButton.position.x + 174, chooseButton.position.y)
    }
}


