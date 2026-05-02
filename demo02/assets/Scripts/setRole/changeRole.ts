import { _decorator, Component, director, Label, Node, sys, Tween, Vec3 } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('changeRole')
export class changeRole extends Component {
    // 除了默认角色外的角色的价格
    role2Cost: number = 200;
    role3Cost: number = 4000;
    role4Cost: number = 70000;

    width: number = 284;

    // 外部控制角色数量
    @property
    roleNum: number = 3;

    // 角色容器节点
    @property(Node)
    RoleContainer: Node | null = null;

    // 购买失败弹窗
    @property(Node)
    popupController: Node | null = null; 

    // 切换角色成功的弹窗
    @property(Node)
    useSuccessPopup: Node | null = null; 

    // 购买角色成功的弹窗
    @property(Node)
    BuySuccessPopup: Node | null = null; 

    // 限制切换角色的时间
    canClickRight: boolean = true;
    canClickLeft : boolean = true;

    changeRoleRight() {
        // this.canClick = false;
        if (this.RoleContainer) {
            let curPos = this.RoleContainer.position;

            // 从存储中获取玩家的所拥有的角色列表
            let playerRoles = sys.localStorage.getItem('playerRolesList');

            let buttonLabel = director.getScene().getChildByPath('Canvas/select/Label');

            if (curPos.x === 0) {

                let roleIndex = '1';

                if (!playerRoles.includes(roleIndex)) {

                    let birdLabel = director.getScene().getChildByPath('Canvas/role/ROLE2/Label');

                    birdLabel.getComponent(Label).string = 'Unlock for 200 coins';
                    buttonLabel.getComponent(Label).string = 'Buy this character'

                } else {

                    let birdLabel = director.getScene().getChildByPath('Canvas/role/ROLE2/Label');

                    birdLabel.getComponent(Label).string = 'You can use this bird.';
                    buttonLabel.getComponent(Label).string = 'Use this character';

                }

            } else if (curPos.x === -284) {

                let roleIndex = '2';

                if (!playerRoles.includes(roleIndex)) {

                    let birdLabel = director.getScene().getChildByPath('Canvas/role/ROLE3/Label');

                    birdLabel.getComponent(Label).string = 'Unlock for 4000 coins';
                    buttonLabel.getComponent(Label).string = 'Buy this character'

                } else {

                    let birdLabel = director.getScene().getChildByPath('Canvas/role/ROLE3/Label');

                    birdLabel.getComponent(Label).string = 'You can use this bird.';
                    buttonLabel.getComponent(Label).string = 'Use this character';

                }

            } else if (curPos.x === -568) {

                let roleIndex = '3';

                if (!playerRoles.includes(roleIndex)) {

                    let birdLabel = director.getScene().getChildByPath('Canvas/role/ROLE4/Label');

                    birdLabel.getComponent(Label).string = 'Unlock for 70000 coins';
                    buttonLabel.getComponent(Label).string = 'Buy this character'

                } else {

                    let birdLabel = director.getScene().getChildByPath('Canvas/role/ROLE4/Label');

                    birdLabel.getComponent(Label).string = 'You can use this bird.';
                    buttonLabel.getComponent(Label).string = 'Use this character';
                    
                }
            }

            if (this.canClickRight) {
                if (curPos.x > -(this.width * (this.roleNum - 1))) {
                    let tween = new Tween(this.RoleContainer);
                    tween.to(0.2, { position: new Vec3(curPos.x - 284, curPos.y, 0)}, {onStart: () => {
                        this.canClickRight = false;
                    }});
                    tween.start();
                    this.scheduleOnce(() => {
                        this.canClickRight = true;
                    }, 0.2);
                }
            }
        }
    }

    changeRoleLeft() {
        if (this.RoleContainer) {

            let buttonLabel = director.getScene().getChildByPath('Canvas/select/Label');
            buttonLabel.getComponent(Label).string = 'Use this character';

            let playerRoles = sys.localStorage.getItem('playerRolesList');

            let curPos = this.RoleContainer.position;

            if (curPos.x === -284) {
                let roleIndex = '0';
                if (!playerRoles.includes(roleIndex)) {
                    // 修改小鸟信息和按钮的string的逻辑
                    let birdLabel = director.getScene().getChildByPath('Canvas/role/ROLE2/Label');

                    birdLabel.getComponent(Label).string = 'Unlock for 200 coins';
                    buttonLabel.getComponent(Label).string = 'Buy this character'

                } else {

                    let birdLabel = director.getScene().getChildByPath('Canvas/role/ROLE2/Label');

                    birdLabel.getComponent(Label).string = 'You can use this bird.';
                    buttonLabel.getComponent(Label).string = 'Use this character';

                }

            } else if (curPos.x === -568) {
                let roleIndex = '1';
                if (!playerRoles.includes(roleIndex)) {

                    let birdLabel = director.getScene().getChildByPath('Canvas/role/ROLE3/Label');

                    birdLabel.getComponent(Label).string = 'Unlock for 4000 coins';
                    buttonLabel.getComponent(Label).string = 'Buy this character'

                } else {

                    let birdLabel = director.getScene().getChildByPath('Canvas/role/ROLE3/Label');

                    birdLabel.getComponent(Label).string = 'You can use this bird.';
                    buttonLabel.getComponent(Label).string = 'Use this character';

                }

            } else if (curPos.x === -852) {

                let roleIndex = '2';
                if (!playerRoles.includes(roleIndex)) {

                    let birdLabel = director.getScene().getChildByPath('Canvas/role/ROLE4/Label');

                    birdLabel.getComponent(Label).string = 'Unlock for 70000 coins';
                    buttonLabel.getComponent(Label).string = 'Buy this character'

                } else {

                    let birdLabel = director.getScene().getChildByPath('Canvas/role/ROLE4/Label');

                    birdLabel.getComponent(Label).string = 'You can use this bird.';
                    buttonLabel.getComponent(Label).string = 'Use this character';

                }
            }

            if (this.canClickRight) {
                if (curPos.x < 0) {
                    let tween = new Tween(this.RoleContainer);
                    tween.to(0.2, { position: new Vec3(curPos.x + 284, curPos.y, 0)}, {onStart: () => {
                        this.canClickRight = false;
                    }});
                    tween.start();
                    this.scheduleOnce(() => {
                        this.canClickRight = true;
                    }, 0.2);
                }
            }
            
        }
    }

    // 点击'使用角色'触发的回调
    userCharacter() {
        // 从存储中获取玩家的金币值
        let goldCoinsNum = sys.localStorage.getItem('goldCoinsNum');
        // 获取当前玩家选择的角色
        let charPos = this.RoleContainer.position.x;

        // 获取玩家拥有角色的列表
        let playerRoles = sys.localStorage.getItem('playerRolesList');

        console.log(charPos);

        // 如果用户选择第一个角色
        if (charPos === 0) {
            // 免费角色, 直接换角色
            sys.localStorage.setItem("curRole", 0);

            this.useSuccessPopup.active = true;
            this.scheduleOnce(this.hideUseSuccessPopup, 1);

        } else if (charPos === -284) {

            let charIndex = 1;
            if (playerRoles.includes(charIndex)) {
                sys.localStorage.setItem("curRole", 1);

                this.useSuccessPopup.active = true;
                this.scheduleOnce(this.hideUseSuccessPopup, 1);

            } else {
                // 检查金币余额是否大于该角色的价格
                if (goldCoinsNum > this.role2Cost) {
                    // 把 playerRoles 转换成数组后添加该角色的索引
                    let playerRolesArray = JSON.parse(playerRoles);
                    playerRolesArray.push("1");
                    let playerRolesStr = JSON.stringify(playerRolesArray);

                    // 更新 playerRolesList 的本地存储
                    sys.localStorage.setItem('playerRolesList', playerRolesStr);

                    // 购买后减去金币数量, 并更新本地存储
                    let newGoldCoinsNum = goldCoinsNum - this.role2Cost;
                    sys.localStorage.setItem("goldCoinsNum", newGoldCoinsNum);

                    // 显示购买成功的弹窗
                    this.BuySuccessPopup.active = true;
                    this.scheduleOnce(this.hideBuySuccessPopup, 1);

                    // 玩家购买角色后刷新场景
                    director.loadScene('setRole');

                } else {
                    // 如果金币不够, 显示对应的弹窗
                    this.popupController.active = true;
                    this.scheduleOnce(this.hidePopup, 1);
                }
            }

        } else if(charPos === -568) {
            let charIndex = 2;
            if (playerRoles.includes(charIndex)) {
                sys.localStorage.setItem("curRole", 2);

                this.useSuccessPopup.active = true;
                this.scheduleOnce(this.hideUseSuccessPopup, 1);
            } else {
                if (goldCoinsNum > this.role3Cost) {
                    // 给玩家拥有角色列表添加元素
                    console.log(playerRoles);
                    let playerRolesArray = JSON.parse(playerRoles);
                    playerRolesArray.push("2");
                    let playerRolesStr = JSON.stringify(playerRolesArray);
                    console.log(playerRoles);

                    sys.localStorage.setItem('playerRolesList', playerRolesStr);

                    let newGoldCoinsNum = goldCoinsNum - this.role3Cost;
                    sys.localStorage.setItem("goldCoinsNum", newGoldCoinsNum);

                    this.BuySuccessPopup.active = true;
                    this.scheduleOnce(this.hideBuySuccessPopup, 1);

                    director.loadScene('setRole');

                } else {
                    this.popupController.active = true;
                    this.scheduleOnce(this.hidePopup, 1);
                }
            }

        } else if (charPos === -852) {
            let charIndex = 3;
            if (playerRoles.includes(charIndex)) {
                sys.localStorage.setItem("curRole", 3);

                this.useSuccessPopup.active = true;
                this.scheduleOnce(this.hideUseSuccessPopup, 1);
            } else {
                if (goldCoinsNum > this.role4Cost) {

                    let playerRolesArray = JSON.parse(playerRoles);
                    playerRolesArray.push("3");
                    let playerRolesStr = JSON.stringify(playerRolesArray);

                    sys.localStorage.setItem('playerRolesList', playerRolesStr);

                    let newGoldCoinsNum = goldCoinsNum - this.role4Cost;
                    sys.localStorage.setItem("goldCoinsNum", newGoldCoinsNum);

                    this.BuySuccessPopup.active = true;
                    this.scheduleOnce(this.hideBuySuccessPopup, 1);

                    director.loadScene('setRole');
                    
                } else {
                    this.popupController.active = true;
                    this.scheduleOnce(this.hidePopup, 1);
                }
            }
        }
    }

    hidePopup() {
        this.popupController.active = false;
    }

    hideUseSuccessPopup() {
        this.useSuccessPopup.active = false;
    }

    hideBuySuccessPopup() {
        this.BuySuccessPopup.active = false;
    }
}


