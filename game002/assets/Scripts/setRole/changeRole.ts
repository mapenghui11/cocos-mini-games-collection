import { _decorator, Component, director, Label, Node, sys, Tween, Vec3 } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('changeRole')
export class changeRole extends Component {
    // 除了默认角色外的角色的价格
    role2Cost: number = 800;
    role3Cost: Array<number> = [2000, 1000];
    role4Cost: Array<number> = [6000, 2000];
    role5Cost: Array<number> = [10000, 4000];
    role6Cost: Array<number> = [40000, 8000];

    width: number = 284;

    // 外部控制角色数量
    roleNum: number = 8;

    // 角色容器节点
    @property(Node)
    RoleContainer: Node | null = null;

    // 购买失败弹窗
    @property(Node)
    popupController: Node | null = null;

    // 购买失败(钻石不足)弹窗
    @property(Node)
    buyFailPopup: Node | null = null;

    @property(Node)
    buyFailPopup2: Node | null = null;

    // 切换角色成功的弹窗
    @property(Node)
    useSuccessPopup: Node | null = null;

    // 购买角色成功的弹窗
    @property(Node)
    BuySuccessPopup: Node | null = null;

    // 限制切换角色的时间
    canClickRight: boolean = true;
    canClickLeft: boolean = true;

    playerRolesList = ['0'];

    changeRoleRight() {
        if (this.RoleContainer) {
            let curPos = this.RoleContainer.position;

            // 从存储中获取玩家的所拥有的角色列表
            let playerRoles = sys.localStorage.getItem('playerRolesList');

            if (playerRoles === null) {
                playerRoles = ['0'];
                // const playerRolesStr = JSON.stringify(this.playerRolesList);
                // sys.localStorage.setItem('playerRolesList', playerRolesStr);
            }

            // let buttonLabel = director.getScene().getChildByPath('Canvas/select/Label');

            if (curPos.x === 0) {

                let roleIndex = '1';

                if (!playerRoles.includes(roleIndex)) {

                    // buttonLabel.getComponent(Label).string = 'Buy this character'
                    let button1 = director.getScene().getChildByPath('Canvas/select');
                    let button2 = director.getScene().getChildByPath('Canvas/select2');

                    button1.active = false;
                    button2.active = true;

                } else {

                    let birdLabel = director.getScene().getChildByPath('Canvas/role/ROLE2/Label');
                    let birdLabel2 = director.getScene().getChildByPath('Canvas/role/ROLE2/cost');

                    birdLabel.active = true;
                    birdLabel2.active = false;

                    let button1 = director.getScene().getChildByPath('Canvas/select');
                    let button2 = director.getScene().getChildByPath('Canvas/select2');

                    button1.active = true;
                    button2.active = false;

                    // buttonLabel.getComponent(Label).string = 'Use this character';
                }

            } else if (curPos.x === -284) {

                let roleIndex = '2';

                if (!playerRoles.includes(roleIndex)) {

                    // buttonLabel.getComponent(Label).string = 'Buy this character'
                    let button1 = director.getScene().getChildByPath('Canvas/select');
                    let button2 = director.getScene().getChildByPath('Canvas/select2');

                    button1.active = false;
                    button2.active = true;

                } else {

                    let birdLabel = director.getScene().getChildByPath('Canvas/role/ROLE3/Label');
                    let birdLabel2 = director.getScene().getChildByPath('Canvas/role/ROLE3/cost');

                    birdLabel.active = true;
                    birdLabel2.active = false;

                    let button1 = director.getScene().getChildByPath('Canvas/select');
                    let button2 = director.getScene().getChildByPath('Canvas/select2');

                    button1.active = true;
                    button2.active = false;

                    // buttonLabel.getComponent(Label).string = 'Use this character';

                }

            } else if (curPos.x === -568) {

                let roleIndex = '3';

                if (!playerRoles.includes(roleIndex)) {

                    // buttonLabel.getComponent(Label).string = 'Buy this character'
                    let button1 = director.getScene().getChildByPath('Canvas/select');
                    let button2 = director.getScene().getChildByPath('Canvas/select2');

                    button1.active = false;
                    button2.active = true;

                } else {

                    let birdLabel = director.getScene().getChildByPath('Canvas/role/ROLE4/Label');
                    let birdLabel2 = director.getScene().getChildByPath('Canvas/role/ROLE4/cost');

                    birdLabel.active = true;
                    birdLabel2.active = false;

                    // buttonLabel.getComponent(Label).string = 'Use this character';
                    let button1 = director.getScene().getChildByPath('Canvas/select');
                    let button2 = director.getScene().getChildByPath('Canvas/select2');

                    button1.active = true;
                    button2.active = false;

                }
            } else if (curPos.x === -852) {

                let roleIndex = '4';

                if (!playerRoles.includes(roleIndex)) {

                    // buttonLabel.getComponent(Label).string = 'Buy this character'
                    let button1 = director.getScene().getChildByPath('Canvas/select');
                    let button2 = director.getScene().getChildByPath('Canvas/select2');

                    button1.active = false;
                    button2.active = true;

                } else {
                    let birdLabel = director.getScene().getChildByPath('Canvas/role/ROLE5/Label');
                    let birdLabel2 = director.getScene().getChildByPath('Canvas/role/ROLE5/cost');

                    birdLabel.active = true;
                    birdLabel2.active = false;

                    // buttonLabel.getComponent(Label).string = 'Use this character';
                    let button1 = director.getScene().getChildByPath('Canvas/select');
                    let button2 = director.getScene().getChildByPath('Canvas/select2');

                    button1.active = true;
                    button2.active = false;

                }
            } else if (curPos.x === -1136) {

                let roleIndex = '5';

                if (!playerRoles.includes(roleIndex)) {

                    // let birdLabel = director.getScene().getChildByPath('Canvas/role/ROLE3/Label');

                    // birdLabel.getComponent(Label).string = 'Unlock for 4000 coins';
                    // buttonLabel.getComponent(Label).string = 'Buy this character'
                    let button1 = director.getScene().getChildByPath('Canvas/select');
                    let button2 = director.getScene().getChildByPath('Canvas/select2');

                    button1.active = false;
                    button2.active = true;

                } else {

                    let birdLabel = director.getScene().getChildByPath('Canvas/role/ROLE6/Label');
                    let birdLabel2 = director.getScene().getChildByPath('Canvas/role/ROLE6/cost');

                    birdLabel.active = true;
                    birdLabel2.active = false;

                    // buttonLabel.getComponent(Label).string = 'Use this character';
                    let button1 = director.getScene().getChildByPath('Canvas/select');
                    let button2 = director.getScene().getChildByPath('Canvas/select2');

                    button1.active = true;
                    button2.active = false;

                }
            } else if (curPos.x === -1420) {

                let roleIndex = '6';

                if (!playerRoles.includes(roleIndex)) {

                    // buttonLabel.getComponent(Label).string = 'Buy this character'
                    let button1 = director.getScene().getChildByPath('Canvas/select');
                    let button2 = director.getScene().getChildByPath('Canvas/select2');

                    button1.active = false;
                    button2.active = true;

                } else {

                    let birdLabel = director.getScene().getChildByPath('Canvas/role/ROLE7/Label');
                    let birdLabel2 = director.getScene().getChildByPath('Canvas/role/ROLE7/cost');

                    birdLabel.active = true;
                    birdLabel2.active = false;

                    let button1 = director.getScene().getChildByPath('Canvas/select');
                    let button2 = director.getScene().getChildByPath('Canvas/select2');

                    button1.active = true;
                    button2.active = false;

                    // buttonLabel.getComponent(Label).string = 'Use this character';

                }
            } else if (curPos.x === -1704) {

                let roleIndex = '7';

                if (!playerRoles.includes(roleIndex)) {

                    // let birdLabel = director.getScene().getChildByPath('Canvas/role/ROLE3/Label');

                    // birdLabel.getComponent(Label).string = 'Unlock for 4000 coins';
                    // buttonLabel.getComponent(Label).string = 'Buy this character'
                    let button1 = director.getScene().getChildByPath('Canvas/select');
                    let button2 = director.getScene().getChildByPath('Canvas/select2');

                    button1.active = false;
                    button2.active = true;

                } else {

                    let birdLabel = director.getScene().getChildByPath('Canvas/role/ROLE8/Label');
                    let birdLabel2 = director.getScene().getChildByPath('Canvas/role/ROLE8/cost');

                    birdLabel.active = true;
                    birdLabel2.active = false;

                    let button1 = director.getScene().getChildByPath('Canvas/select');
                    let button2 = director.getScene().getChildByPath('Canvas/select2');

                    button1.active = true;
                    button2.active = false;

                    // buttonLabel.getComponent(Label).string = 'Use this character';

                }
            } else if (curPos.x === -1988) {

                let roleIndex = '8';

                if (!playerRoles.includes(roleIndex)) {

                    // buttonLabel.getComponent(Label).string = 'Buy this character'
                    let button1 = director.getScene().getChildByPath('Canvas/select');
                    let button2 = director.getScene().getChildByPath('Canvas/select2');

                    button1.active = false;
                    button2.active = true;

                } else {

                    let birdLabel = director.getScene().getChildByPath('Canvas/role/ROLE9/Label');
                    let birdLabel2 = director.getScene().getChildByPath('Canvas/role/ROLE9/cost');

                    birdLabel.active = true;
                    birdLabel2.active = false;

                    let button1 = director.getScene().getChildByPath('Canvas/select');
                    let button2 = director.getScene().getChildByPath('Canvas/select2');

                    button1.active = true;
                    button2.active = false;

                    // buttonLabel.getComponent(Label).string = 'Use this character';

                }
            }

            if (this.canClickRight) {
                if (curPos.x > -(this.width * (this.roleNum))) {
                    let tween = new Tween(this.RoleContainer);
                    tween.to(0.2, { position: new Vec3(curPos.x - 284, curPos.y, 0) }, {
                        onStart: () => {
                            this.canClickRight = false;
                        }
                    });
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

            if (playerRoles === null) {
                playerRoles = ['0'];
            }

            let curPos = this.RoleContainer.position;

            if (curPos.x === -284) {
                let roleIndex = '0';
                // console.log('监听到点击左键');
                if (!playerRoles.includes(roleIndex)) {
                    let button1 = director.getScene().getChildByPath('Canvas/select');
                    let button2 = director.getScene().getChildByPath('Canvas/select2');

                    button1.active = false;
                    button2.active = true;

                } else {

                    let button1 = director.getScene().getChildByPath('Canvas/select');
                    let button2 = director.getScene().getChildByPath('Canvas/select2');

                    button1.active = true;
                    button2.active = false;

                }

            } else if (curPos.x === -568) {
                let roleIndex = '1';
                if (!playerRoles.includes(roleIndex)) {

                    let button1 = director.getScene().getChildByPath('Canvas/select');
                    let button2 = director.getScene().getChildByPath('Canvas/select2');

                    button1.active = false;
                    button2.active = true;

                } else {

                    let birdLabel = director.getScene().getChildByPath('Canvas/role/ROLE2/Label');
                    let birdLabel2 = director.getScene().getChildByPath('Canvas/role/ROLE2/cost');

                    birdLabel.active = true;
                    birdLabel2.active = false;

                    let button1 = director.getScene().getChildByPath('Canvas/select');
                    let button2 = director.getScene().getChildByPath('Canvas/select2');

                    button1.active = true;
                    button2.active = false;

                }

            } else if (curPos.x === -852) {

                let roleIndex = '2';
                if (!playerRoles.includes(roleIndex)) {

                    let button1 = director.getScene().getChildByPath('Canvas/select');
                    let button2 = director.getScene().getChildByPath('Canvas/select2');

                    button1.active = false;
                    button2.active = true;

                } else {

                    let birdLabel = director.getScene().getChildByPath('Canvas/role/ROLE3/Label');
                    let birdLabel2 = director.getScene().getChildByPath('Canvas/role/ROLE3/cost');

                    birdLabel.active = true;
                    birdLabel2.active = false;

                    let button1 = director.getScene().getChildByPath('Canvas/select');
                    let button2 = director.getScene().getChildByPath('Canvas/select2');

                    button1.active = true;
                    button2.active = false;

                }
            } else if (curPos.x === -1136) {

                let roleIndex = '3';

                if (!playerRoles.includes(roleIndex)) {
                    let button1 = director.getScene().getChildByPath('Canvas/select');
                    let button2 = director.getScene().getChildByPath('Canvas/select2');

                    button1.active = false;
                    button2.active = true;

                } else {
                    let birdLabel = director.getScene().getChildByPath('Canvas/role/ROLE4/Label');
                    let birdLabel2 = director.getScene().getChildByPath('Canvas/role/ROLE4/cost');

                    birdLabel.active = true;
                    birdLabel2.active = false;

                    let button1 = director.getScene().getChildByPath('Canvas/select');
                    let button2 = director.getScene().getChildByPath('Canvas/select2');

                    button1.active = true;
                    button2.active = false;

                }
            } else if (curPos.x === -1420) {

                let roleIndex = '4';
                if (!playerRoles.includes(roleIndex)) {

                    let button1 = director.getScene().getChildByPath('Canvas/select');
                    let button2 = director.getScene().getChildByPath('Canvas/select2');

                    button1.active = false;
                    button2.active = true;

                } else {
                    let birdLabel = director.getScene().getChildByPath('Canvas/role/ROLE5/Label');
                    let birdLabel2 = director.getScene().getChildByPath('Canvas/role/ROLE5/cost');

                    birdLabel.active = true;
                    birdLabel2.active = false;

                    let button1 = director.getScene().getChildByPath('Canvas/select');
                    let button2 = director.getScene().getChildByPath('Canvas/select2');

                    button1.active = true;
                    button2.active = false;

                }
            } else if (curPos.x === -1704) {

                let roleIndex = '5';
                if (!playerRoles.includes(roleIndex)) {

                    let button1 = director.getScene().getChildByPath('Canvas/select');
                    let button2 = director.getScene().getChildByPath('Canvas/select2');

                    button1.active = false;
                    button2.active = true;

                } else {

                    let birdLabel = director.getScene().getChildByPath('Canvas/role/ROLE6/Label');
                    let birdLabel2 = director.getScene().getChildByPath('Canvas/role/ROLE6/cost');

                    birdLabel.active = true;
                    birdLabel2.active = false;

                    let button1 = director.getScene().getChildByPath('Canvas/select');
                    let button2 = director.getScene().getChildByPath('Canvas/select2');

                    button1.active = true;
                    button2.active = false;

                }
            } else if (curPos.x === -1988) {

                let roleIndex = '6';
                if (!playerRoles.includes(roleIndex)) {

                    let button1 = director.getScene().getChildByPath('Canvas/select');
                    let button2 = director.getScene().getChildByPath('Canvas/select2');

                    button1.active = false;
                    button2.active = true;

                } else {

                    let birdLabel = director.getScene().getChildByPath('Canvas/role/ROLE7/Label');
                    let birdLabel2 = director.getScene().getChildByPath('Canvas/role/ROLE7/cost');

                    birdLabel.active = true;
                    birdLabel2.active = false;

                    let button1 = director.getScene().getChildByPath('Canvas/select');
                    let button2 = director.getScene().getChildByPath('Canvas/select2');

                    button1.active = true;
                    button2.active = false;

                }
            } else if (curPos.x === -2272) {

                let roleIndex = '7';
                if (!playerRoles.includes(roleIndex)) {
                    let button1 = director.getScene().getChildByPath('Canvas/select');
                    let button2 = director.getScene().getChildByPath('Canvas/select2');

                    button1.active = false;
                    button2.active = true;

                } else {

                    let birdLabel = director.getScene().getChildByPath('Canvas/role/ROLE8/Label');
                    let birdLabel2 = director.getScene().getChildByPath('Canvas/role/ROLE8/cost');

                    birdLabel.active = true;
                    birdLabel2.active = false;

                    let button1 = director.getScene().getChildByPath('Canvas/select');
                    let button2 = director.getScene().getChildByPath('Canvas/select2');

                    button1.active = true;
                    button2.active = false;

                }
            }

            if (this.canClickRight) {
                if (curPos.x < 0) {
                    let tween = new Tween(this.RoleContainer);
                    tween.to(0.2, { position: new Vec3(curPos.x + 284, curPos.y, 0) }, {
                        onStart: () => {
                            this.canClickRight = false;
                        }
                    });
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
        // 获取玩家的钻石数量
        let diamondNum = sys.localStorage.getItem('diamondNum');

        // 检查金币和钻石是否为空, 为空则置零
        if (diamondNum === null) {
            sys.localStorage.setItem('diamondNum', 0);
        } else if (goldCoinsNum === null) {
            sys.localStorage.setItem('goldCoinsNum', 0);
        }

        // 获取当前玩家选择的角色
        let charPos = this.RoleContainer.position.x;

        // 获取玩家拥有角色的列表
        let playerRoles = sys.localStorage.getItem('playerRolesList');

        if (playerRoles === null) {
            playerRoles = ['0'];
            playerRoles = JSON.stringify(playerRoles);
        }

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
                if (goldCoinsNum >= this.role2Cost) {
                    // 把 playerRoles 转换成数组后添加该角色的索引
                    let playerRolesArray = JSON.parse(playerRoles);
                    playerRolesArray.push("1");
                    let playerRolesStr = JSON.stringify(playerRolesArray);

                    // 更新 playerRolesList 的本地存储
                    sys.localStorage.setItem('playerRolesList', playerRolesStr);

                    // 购买后减去金币数量, 并更新本地存储
                    let newGoldCoinsNum = goldCoinsNum - this.role2Cost;
                    sys.localStorage.setItem("goldCoinsNum", newGoldCoinsNum);

                    director.loadScene('setRole', () => {

                        let popUp = director.getScene().getChildByPath('Canvas/buySuccessPopUp');
                        let roles = director.getScene().getChildByPath('Canvas/role');

                        if (popUp && roles) {
                            popUp.active = true;
                            this.scheduleOnce(this.hideBuySuccessPopup, 1);
                            roles.setPosition(charPos, 0, 0);

                            let birdLabel = director.getScene().getChildByPath('Canvas/role/ROLE2/Label');
                            let birdLabel2 = director.getScene().getChildByPath('Canvas/role/ROLE2/cost');
        
                            birdLabel.active = true;
                            birdLabel2.active = false;
                        }
                    });

                } else {
                    // 如果金币不够, 显示对应的弹窗
                    this.popupController.active = true;
                    this.scheduleOnce(this.hidePopup, 1);
                }
            }

        } else if (charPos === -568) {
            let charIndex = 2;
            if (playerRoles.includes(charIndex)) {
                sys.localStorage.setItem("curRole", 2);

                this.useSuccessPopup.active = true;
                this.scheduleOnce(this.hideUseSuccessPopup, 1);
            } else {
                if (goldCoinsNum >= this.role3Cost[0] && diamondNum >= this.role3Cost[1]) {
                    // 给玩家拥有角色列表添加元素
                    let playerRolesArray = JSON.parse(playerRoles);
                    playerRolesArray.push("2");
                    let playerRolesStr = JSON.stringify(playerRolesArray);

                    sys.localStorage.setItem('playerRolesList', playerRolesStr);

                    let newGoldCoinsNum = goldCoinsNum - this.role3Cost[0];
                    sys.localStorage.setItem("goldCoinsNum", newGoldCoinsNum);

                    let newDiamondNum = diamondNum - this.role3Cost[1];
                    sys.localStorage.setItem("diamondNum", newDiamondNum);

                    director.loadScene('setRole', () => {

                        let popUp = director.getScene().getChildByPath('Canvas/buySuccessPopUp');
                        let roles = director.getScene().getChildByPath('Canvas/role');

                        if (popUp && roles) {
                            popUp.active = true;
                            this.scheduleOnce(this.hideBuySuccessPopup, 1);
                            roles.setPosition(charPos, 0, 0);
                            let birdLabel = director.getScene().getChildByPath('Canvas/role/ROLE3/Label');
                            let birdLabel2 = director.getScene().getChildByPath('Canvas/role/ROLE3/cost');
        
                            birdLabel.active = true;
                            birdLabel2.active = false;
                        }
                    });

                    console.log(this.RoleContainer.position);

                } else {
                    if (goldCoinsNum < this.role3Cost[0]) {
                        this.popupController.active = true;
                        this.scheduleOnce(this.hidePopup, 1);
                    } else {
                        this.buyFailPopup2.active = true;
                        this.scheduleOnce(this.hideBuyFailPopup, 1);
                    }
                }
            }

        } else if (charPos === -852) {
            let charIndex = 3;
            if (playerRoles.includes(charIndex)) {
                sys.localStorage.setItem("curRole", 3);

                this.useSuccessPopup.active = true;
                this.scheduleOnce(this.hideUseSuccessPopup, 1);
            } else {
                if (goldCoinsNum >= this.role4Cost[0] && diamondNum >= this.role4Cost[1]) {

                    let playerRolesArray = JSON.parse(playerRoles);
                    playerRolesArray.push("3");
                    let playerRolesStr = JSON.stringify(playerRolesArray);

                    sys.localStorage.setItem('playerRolesList', playerRolesStr);

                    let newGoldCoinsNum = goldCoinsNum - this.role4Cost[0];
                    sys.localStorage.setItem("goldCoinsNum", newGoldCoinsNum);

                    let newDiamondNum = diamondNum - this.role4Cost[1];
                    sys.localStorage.setItem("diamondNum", newDiamondNum);

                    director.loadScene('setRole', () => {

                        let popUp = director.getScene().getChildByPath('Canvas/buySuccessPopUp');
                        let roles = director.getScene().getChildByPath('Canvas/role');

                        if (popUp && roles) {
                            popUp.active = true;
                            this.scheduleOnce(this.hideBuySuccessPopup, 1);
                            roles.setPosition(charPos, 0, 0);
                            let birdLabel = director.getScene().getChildByPath('Canvas/role/ROLE4/Label');
                            let birdLabel2 = director.getScene().getChildByPath('Canvas/role/ROLE4/cost');
        
                            birdLabel.active = true;
                            birdLabel2.active = false;
                        }
                    });

                } else {
                    if (goldCoinsNum < this.role4Cost[0]) {
                        this.popupController.active = true;
                        this.scheduleOnce(this.hidePopup, 1);
                    } else {
                        this.buyFailPopup2.active = true;
                        this.scheduleOnce(this.hideBuyFailPopup, 1);
                    }
                }
            }
        } else if (charPos === -1136) {
            let charIndex = 4;
            if (playerRoles.includes(charIndex)) {
                sys.localStorage.setItem("curRole", 4);

                this.useSuccessPopup.active = true;
                this.scheduleOnce(this.hideUseSuccessPopup, 1);
            } else {
                if (goldCoinsNum >= this.role5Cost[0] && diamondNum >= this.role5Cost[1]) {

                    let playerRolesArray = JSON.parse(playerRoles);
                    playerRolesArray.push("4");
                    let playerRolesStr = JSON.stringify(playerRolesArray);

                    sys.localStorage.setItem('playerRolesList', playerRolesStr);

                    let newGoldCoinsNum = goldCoinsNum - this.role5Cost[0];
                    sys.localStorage.setItem("goldCoinsNum", newGoldCoinsNum);

                    let newDiamondNum = diamondNum - this.role5Cost[1];
                    sys.localStorage.setItem("diamondNum", newDiamondNum);

                    director.loadScene('setRole', () => {

                        let popUp = director.getScene().getChildByPath('Canvas/buySuccessPopUp');
                        let roles = director.getScene().getChildByPath('Canvas/role');

                        if (popUp && roles) {
                            popUp.active = true;
                            this.scheduleOnce(this.hideBuySuccessPopup, 1);
                            roles.setPosition(charPos, 0, 0);
                            let birdLabel = director.getScene().getChildByPath('Canvas/role/ROLE5/Label');
                            let birdLabel2 = director.getScene().getChildByPath('Canvas/role/ROLE5/cost');
        
                            birdLabel.active = true;
                            birdLabel2.active = false;
                        }
                    });


                } else {
                    if (goldCoinsNum < this.role5Cost[0]) {
                        this.popupController.active = true;
                        this.scheduleOnce(this.hidePopup, 1);
                    } else {
                        this.buyFailPopup2.active = true;
                        this.scheduleOnce(this.hideBuyFailPopup, 1);
                    }

                }
            }
        } else if (charPos === -1420) {
            let charIndex = 5;
            if (playerRoles.includes(charIndex)) {
                sys.localStorage.setItem("curRole", 5);

                this.useSuccessPopup.active = true;
                this.scheduleOnce(this.hideUseSuccessPopup, 1);
            } else {
                if (goldCoinsNum >= this.role6Cost[0] && diamondNum >= this.role6Cost[1]) {

                    let playerRolesArray = JSON.parse(playerRoles);
                    playerRolesArray.push("5");
                    let playerRolesStr = JSON.stringify(playerRolesArray);

                    sys.localStorage.setItem('playerRolesList', playerRolesStr);

                    let newGoldCoinsNum = goldCoinsNum - this.role6Cost[0];
                    sys.localStorage.setItem("goldCoinsNum", newGoldCoinsNum);

                    let newDiamondNum = diamondNum - this.role6Cost[1];
                    sys.localStorage.setItem("diamondNum", newDiamondNum);

                    director.loadScene('setRole', () => {

                        let popUp = director.getScene().getChildByPath('Canvas/buySuccessPopUp');
                        let roles = director.getScene().getChildByPath('Canvas/role');

                        if (popUp && roles) {
                            popUp.active = true;
                            this.scheduleOnce(this.hideBuySuccessPopup, 1);
                            roles.setPosition(charPos, 0, 0);
                            let birdLabel = director.getScene().getChildByPath('Canvas/role/ROLE6/Label');
                            let birdLabel2 = director.getScene().getChildByPath('Canvas/role/ROLE6/cost');
        
                            birdLabel.active = true;
                            birdLabel2.active = false;
                        }
                    });
                } else {
                    if (goldCoinsNum < this.role6Cost[0]) {
                        this.popupController.active = true;
                        this.scheduleOnce(this.hidePopup, 1);
                    } else {
                        console.log(diamondNum);
                        this.buyFailPopup2.active = true;
                        this.scheduleOnce(this.hideBuyFailPopup, 1);
                    }

                }
            }
        }
    }

    hidePopup() {
        this.popupController.active = false;
    }

    hideBuyFailPopup() {
        this.buyFailPopup.active = false;
    }

    hideUseSuccessPopup() {
        this.useSuccessPopup.active = false;
    }

    hideBuySuccessPopup() {
        let popUp = director.getScene().getChildByPath('Canvas/buySuccessPopUp');
        console.log(popUp);
        if (popUp) {
            popUp.active = false;
        }
    }
}


