import { Tabs } from 'radix-ui';
import ChatBot from './components/chat/ChatBot';
import ReviewList from './components/reviews/ReviewList';

const tabClassName =
   'cursor-pointer rounded-md px-4 py-2 text-sm font-medium text-muted-foreground data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm focus-visible:outline-2 focus-visible:outline-ring';

function App() {
   return (
      <main className="mx-auto flex h-dvh w-full max-w-3xl flex-col p-4">
         <Tabs.Root
            defaultValue="reviews"
            className="flex min-h-0 flex-1 flex-col gap-4"
         >
            <Tabs.List
               aria-label="App features"
               className="flex shrink-0 gap-1 self-start rounded-lg bg-muted p-1"
            >
               <Tabs.Trigger value="reviews" className={tabClassName}>
                  Reviews
               </Tabs.Trigger>
               <Tabs.Trigger value="chat" className={tabClassName}>
                  Support Chat
               </Tabs.Trigger>
            </Tabs.List>
            <Tabs.Content
               value="reviews"
               forceMount
               className="min-h-0 flex-1 overflow-y-auto data-[state=inactive]:hidden"
            >
               <ReviewList productId={3} />
            </Tabs.Content>
            <Tabs.Content
               value="chat"
               forceMount
               className="min-h-0 flex-1 data-[state=inactive]:hidden"
            >
               <ChatBot />
            </Tabs.Content>
         </Tabs.Root>
      </main>
   );
}

export default App;
