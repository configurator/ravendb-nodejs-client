import { CloseSubclauseToken } from "./Tokens/CloseSubclauseToken";
import { QueryToken } from "./Tokens/QueryToken";
import { OpenSubclauseToken } from "./Tokens/OpenSubclauseToken";
import { IntersectMarkerToken } from "./Tokens/IntersectMarkerToken";
import { StringBuilder } from "../../Utility/StringBuilder";

export class DocumentQueryHelper {
    public static addSpaceIfNeeded(
        previousToken: QueryToken, currentToken: QueryToken, writer: StringBuilder): void {
        if (!previousToken) {
            return;
        }

        if (previousToken instanceof OpenSubclauseToken
            || currentToken instanceof CloseSubclauseToken
            || currentToken instanceof IntersectMarkerToken) {
            return;
        }
        writer.append(" ");
    }
}
