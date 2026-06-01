import Warrior from "../baseCharacter/warrior";
import Wizard from "../baseCharacter/wizard";
import Archer from "../baseCharacter/archer";

export default interface IUnitFactory {
    warrior(): Warrior;
    wizard(): Wizard;
    archer(): Archer;
}
