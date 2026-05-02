import { _decorator, Button, Component, director, Label, Node, sys, Tween, Vec3 } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('selectRole')
export class selectRole extends Component {

    // 屏幕宽度
    width: number = 640;

    changeTime: number = 0.3;

    @property(Label)
    diamondNumLabel: Label = null;

    @property(Label)
    highestScoreLabel: Label = null;

    @property(Node)
    allRoles: Node = null;

    @property(Node)
    allRolesButton: Node = null;

    onLoad() {
        // sys.localStorage.clear()
        // sys.localStorage.setItem("game041-diamondNum", 10000)

        let unlockRole = sys.localStorage.getItem("game041-unlockRole")
        if (unlockRole === null) {
            unlockRole = [1]
            sys.localStorage.setItem("game041-unlockRole", JSON.stringify(unlockRole))
        }
        for (let i of unlockRole) {
            if (i > 1) {
                let mask = director.getScene().getChildByPath(`Canvas/pageButton/allRoleButton/role${i}/locked`)
                mask.active = false
            }
        }

        let diamondNum = sys.localStorage.getItem("game041-diamondNum")
        if (diamondNum === null) {
            sys.localStorage.setItem("game041-diamondNum", 0)
            diamondNum = sys.localStorage.getItem("game041-diamondNum")
        }
        this.diamondNumLabel.string = diamondNum

        let curRole = sys.localStorage.getItem("game041-curRole")
        if (curRole === null) {
            sys.localStorage.setItem("game041-curRole", 1)
            curRole = sys.localStorage.getItem("game041-curRole")
        }
        let button = director.getScene().getChildByPath(`Canvas/pageButton/allRoleButton/role${curRole}`)
        button.getComponent(Button).interactable = false
        let targetRole = this.allRoles.getChildByName(`role${curRole}`)
        targetRole.active = true

        let highestScore = sys.localStorage.getItem("game041-highestScore")
        if (highestScore === null) {
            sys.localStorage.setItem("game041-highestScore", 0)
            highestScore = sys.localStorage.getItem("game041-highestScore")
        }
        this.highestScoreLabel.string = `${highestScore}`

        let reviveNum = sys.localStorage.getItem("game041-reviveNum")
        if (reviveNum === null) {
            sys.localStorage.setItem("game041-reviveNum", 0)
        }
    }

    roleMoveRight() {
        let curRolesPos = this.allRolesButton.position;
        for (let i = 0; i < 2; i++) {
            if (curRolesPos.x === -this.width * i) {
                this.move(curRolesPos, -1);
                break; 
            }
        }  
    }

    roleMoveLeft() {
        let curRolesPos = this.allRolesButton.position;
        for (let i = 2; i > 0; i--) {
            if (curRolesPos.x === -this.width * i) {
                this.move(curRolesPos, 1);
                break; 
            }
        }  
    }

    move(curRolesPos: Vec3, direction: number) {
        let tween = new Tween(this.allRolesButton);
        tween.to(this.changeTime, { position: new Vec3(curRolesPos.x + this.width * direction, curRolesPos.y, 0) })
        tween.start(); 
    }

    roleOnClick(index: number) {
        let unlockRole = sys.localStorage.getItem('game041-unlockRole')
        unlockRole = JSON.parse(unlockRole)
        if (unlockRole.includes(index)) {
            sys.localStorage.setItem('game041-curRole', index)

            let targetRole = this.allRoles.getChildByName(`role${index}`)
            targetRole.active = true

            for (let r = 1; r < 10; r++) {
                let targetRole = this.allRoles.getChildByName(`role${r}`)
                let targetRoleButton = director.getScene().getChildByPath(`Canvas/pageButton/allRoleButton/role${r}`)
                if (r === index) {
                    targetRole.active = true
                    targetRoleButton.getComponent(Button).interactable = false
                } else {
                    targetRole.active = false
                    targetRoleButton.getComponent(Button).interactable = true
                }
            } 
        }
    }

    role1OnClick() {
        this.roleOnClick(1)
    }

    role2OnClick() {
        this.roleOnClick(2)
    }

    role3OnClick() {
        this.roleOnClick(3)
    }

    role4OnClick() {
        this.roleOnClick(4)
    }

    role5OnClick() {
        this.roleOnClick(5)
    }

    role6OnClick() {
        this.roleOnClick(6)
    }

    role7OnClick() {
        this.roleOnClick(7)
    }

    role8OnClick() {
        this.roleOnClick(8)
    }

    role9OnClick() {
        this.roleOnClick(9)
    }

    update(deltaTime: number) {
        
    }
}

