import { _decorator, Component, director, Label, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('initData')
export class initData extends Component {

    @property(Label)
    coinNumLabel: Label = null;

    start() {

        // sys.localStorage.clear()

        let unlockRole = sys.localStorage.getItem('game058-unlockRole')
        if (unlockRole === null) {
            unlockRole = [1]
            sys.localStorage.setItem("game058-unlockRole", JSON.stringify(unlockRole))
        } 

        let coinNum = sys.localStorage.getItem('game058-coinNum')
        if (coinNum === null) {
            sys.localStorage.setItem('game058-coinNum', 0)
            coinNum = sys.localStorage.getItem('game058-coinNum')
        }

        this.coinNumLabel.string = coinNum

        let curRole = sys.localStorage.getItem('game058-curRole')
        if (curRole === null) {
            sys.localStorage.setItem('game058-curRole', 1)
            curRole = sys.localStorage.getItem('game058-curRole')
        }
        
        director.getScene().getChildByPath(`Canvas/allRole/role${curRole}`).active = true

        let curLevel = sys.localStorage.getItem('game058-curLevel')
        if (curLevel === null) {
            sys.localStorage.setItem('game058-curLevel', 1)
        }
    }


    update(deltaTime: number) {
        
    }
}

