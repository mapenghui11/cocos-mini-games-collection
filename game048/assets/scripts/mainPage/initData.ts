import { _decorator, Component, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('initData')
export class initData extends Component {
    start() {

        // sys.localStorage.clear()
        // sys.localStorage.setItem('game048-coinNum', 10000)
        
        // 初始化數據
        let coinNum = sys.localStorage.getItem('game048-coinNum')
        if (coinNum === null) {
            sys.localStorage.setItem('game048-coinNum', 0)
        }

        let curLevel = sys.localStorage.getItem('game048-curLevel')
        if (curLevel === null) {
            sys.localStorage.setItem('game048-curLevel', 1)
        }

        let curRole = sys.localStorage.getItem('game048-curRole')
        if (curRole === null) {
            sys.localStorage.setItem('game048-curRole', 1)
        }

        let highestScore = sys.localStorage.getItem('game048-highestScore')
        if (highestScore === null) {
            sys.localStorage.setItem('game048-highestScore', 0)
        }

        let unlockRole = sys.localStorage.getItem('game048-unlockRole')
        if (unlockRole === null) {
            unlockRole = [1]
            sys.localStorage.setItem("game048-unlockRole", JSON.stringify(unlockRole))
        } 

        let reviveNum = sys.localStorage.getItem('game048-reviveNum')
        if (reviveNum === null) {
            sys.localStorage.setItem('game048-reviveNum', 0)
        }

        let archiveNum = sys.localStorage.getItem('game048-archiveNum')
        if (archiveNum === null) {
            sys.localStorage.setItem('game048-archiveNum', 0)
        }

        let curSchedule = sys.localStorage.getItem('game048-curSchedule')
        if (curSchedule === null) {
            sys.localStorage.setItem('game048-curSchedule', 0)
        }
    }

    update(deltaTime: number) {
        
    }
}

