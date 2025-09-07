import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

export interface Agent {
  id: string;
  name: string;
  role: string;
  description: string;
  status: 'idle' | 'active' | 'complete' | 'error';
  progress: number;
  currentTask?: string;
  specialization: 'research' | 'writer' | 'editor' | 'seo' | 'qa';
}

interface AgentCardProps {
  agent: Agent;
  className?: string;
}

const statusConfig = {
  idle: { color: 'bg-muted-foreground', label: 'Idle' },
  active: { color: 'bg-status-active', label: 'Active' },
  complete: { color: 'bg-status-complete', label: 'Complete' },
  error: { color: 'bg-status-error', label: 'Error' }
};

const agentColors = {
  research: 'border-agent-research bg-agent-research/10',
  writer: 'border-agent-writer bg-agent-writer/10',
  editor: 'border-agent-editor bg-agent-editor/10',
  seo: 'border-agent-seo bg-agent-seo/10',
  qa: 'border-agent-qa bg-agent-qa/10'
};

export function AgentCard({ agent, className }: AgentCardProps) {
  const statusInfo = statusConfig[agent.status];
  const agentColorClass = agentColors[agent.specialization];

  return (
    <Card className={cn(
      "p-6 transition-smooth hover:shadow-medium border-2",
      agentColorClass,
      className
    )}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={cn(
            "w-3 h-3 rounded-full transition-smooth",
            statusInfo.color,
            agent.status === 'active' && "animate-pulse"
          )} />
          <div>
            <h3 className="font-semibold text-lg">{agent.name}</h3>
            <p className="text-sm text-muted-foreground">{agent.role}</p>
          </div>
        </div>
        <Badge variant="outline" className="text-xs">
          {statusInfo.label}
        </Badge>
      </div>
      
      <p className="text-sm text-muted-foreground mb-4">
        {agent.description}
      </p>
      
      {agent.currentTask && (
        <div className="mb-4">
          <p className="text-sm font-medium mb-2">Current Task:</p>
          <p className="text-sm text-muted-foreground italic">
            "{agent.currentTask}"
          </p>
        </div>
      )}
      
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span>Progress</span>
          <span>{agent.progress}%</span>
        </div>
        <Progress value={agent.progress} className="h-2" />
      </div>
    </Card>
  );
}