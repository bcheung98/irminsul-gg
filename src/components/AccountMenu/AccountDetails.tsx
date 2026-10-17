// Component imports
import FlexBox from "@/components/FlexBox";
import Text from "@/components/Text";
import Image from "@/components/Image";

// Type imports
import type { Session } from "next-auth";

export default function AccountDetails({
    session,
    size = "medium",
}: {
    session: Session;
    size?: "small" | "medium";
}) {
    const imgSize = "32px";

    return (
        <FlexBox spacing={1.5}>
            <Image
                src={`${session.user?.image}`}
                alt={`${session.user?.name}`}
                style={{
                    width: imgSize,
                    height: imgSize,
                    borderRadius: "50%",
                }}
            />
            {size === "medium" && (
                <Text variant="subtitle1" weight="highlight">
                    {`${session.user?.name}`}
                </Text>
            )}
        </FlexBox>
    );
}
