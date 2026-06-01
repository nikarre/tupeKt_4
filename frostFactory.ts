import IUnitFactory from "./IUnitFactory";

import FrostCharacter from "../specialCharacters/frost";

import Warrior from "../baseCharacter/warrior";
import Wizard from "../baseCharacter/wizard";
import Archer from "../baseCharacter/archer";

export default class FrostFactory implements IUnitFactory {
    warrior(): FrostCharacter {
        return new FrostCharacter(new Warrior());
    }

    wizard(): FrostCharacter {
        return new FrostCharacter(new Wizard());
    }

    archer(): FrostCharacter {
        return new FrostCharacter(new Archer());
    }
}
