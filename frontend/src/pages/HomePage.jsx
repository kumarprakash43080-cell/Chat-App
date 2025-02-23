import { useChatStore } from "../store/useChatStore";
import Sidebar from "../components/Sidebar";
import NoChatSelected from "../components/NoChatSelected";
import ChatContainer from "../components/ChatContainer";
import ElegantShape from "../components/ui/ElegantBackground"; // Import ElegantShape

const HomePage = () => {
    const { selectedUser } = useChatStore();

    return (
        <div className=" relative max-h-[calc(100vh-8rem)] max-w-[90vw]">
            <ElegantShape // Use ElegantShape as the background
                delay={0.2}
                width={600}
                height={200}
                rotate={-15}
                gradient="from-primary/[0.15]"
                className="right-[-5%] top-[70%]"
            />
            <ElegantShape
                delay={0.4}
                width={500}
                height={150}
                rotate={-8}
                gradient="from-secondary/[0.15]"
                className="left-[5%] bottom-[5%]"
            />
            <ElegantShape
                delay={0.6}
                width={400}
                height={120}
                rotate={20}
                gradient="from-accent/[0.15]"
                className="right-[15%] top-[10%]"
            />
            <ElegantShape
                delay={0.7}
                width={300}
                height={100}
                rotate={-25}
                gradient="from-primary/[0.15]"
                className="left-[20%] top-[15%]"
            />
            <div className="flex items-center justify-center pt-20 px-4">
                <div className="bg-base-100 rounded-lg shadow-cl w-full max-w-6xl h-[calc(100vh-8rem)]">
                    <div className="flex h-full rounded-lg overflow-hidden">
                        <Sidebar />
                        {!selectedUser ? <NoChatSelected /> : <ChatContainer />}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HomePage;