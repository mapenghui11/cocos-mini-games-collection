import { _decorator, Component, director, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('useRole')
export class useRole extends Component {

    useRole1() {
        this.useRole(1)
    }

    useRole2() {
        this.useRole(2)
    }

    useRole3() {
        this.useRole(3)
    }

    useRole4() {
        this.useRole(4)
    }

    useRole5() {
        this.useRole(5)
    }

    useRole6() {
        this.useRole(6)
    }

    useRole7() {
        this.useRole(7)
    }

    useRole8() {
        this.useRole(8)
    }

    useRole9() {
        this.useRole(9)
    }

    useRole(index: number) {
        sys.localStorage.setItem("game029-currentRole", index)

        for (let i = 1; i < 10; i++) {
            let roleBg = director.getScene().getChildByPath(`Canvas/allRolesBg/role${i}`)
            roleBg.active = false
        }
        let targetRoleBg = director.getScene().getChildByPath(`Canvas/allRolesBg/role${index}`)
        targetRoleBg.active = true
    }
}

