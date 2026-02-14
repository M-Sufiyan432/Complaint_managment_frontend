import React, { useState, useEffect } from 'react';
import { Check, ChevronRight } from 'lucide-react';
import { userService } from '../../services/userService';
import { ONBOARDING_STAGES } from '../../utils/constants';

export const OnboardingFlow = ({ currentStage, onStageComplete }) => {
  const [activeStage, setActiveStage] = useState(currentStage);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setActiveStage(currentStage);
  }, [currentStage]);

  const handleNextStage = async () => {
    try {
      setLoading(true);
      const nextStage = activeStage + 1;
      await userService.updateOnboardingStage(nextStage);
      setActiveStage(nextStage);
      if (onStageComplete) {
        onStageComplete(nextStage);
      }
    } catch (error) {
      console.error('Failed to update onboarding stage:', error);
    } finally {
      setLoading(false);
    }
  };

  const isStageComplete = (stageNumber) => stageNumber < activeStage;
  const isCurrentStage = (stageNumber) => stageNumber === activeStage;

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold mb-6">Onboarding Progress</h2>

      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between mb-2">
          <span className="text-sm text-gray-600">
            Stage {activeStage} of {ONBOARDING_STAGES.length}
          </span>
          <span className="text-sm font-medium text-blue-600">
            {Math.round((activeStage / ONBOARDING_STAGES.length) * 100)}%
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${(activeStage / ONBOARDING_STAGES.length) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Stages */}
      <div className="space-y-4">
        {ONBOARDING_STAGES.map((stage) => (
          <div
            key={stage.stage}
            className={`border rounded-lg p-4 transition-all ${
              isCurrentStage(stage.stage)
                ? 'border-blue-500 bg-blue-50'
                : isStageComplete(stage.stage)
                ? 'border-green-500 bg-green-50'
                : 'border-gray-200 bg-gray-50'
            }`}
          >
            <div className="flex items-start gap-3">
              <div
                className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                  isStageComplete(stage.stage)
                    ? 'bg-green-500 text-white'
                    : isCurrentStage(stage.stage)
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-300 text-gray-600'
                }`}
              >
                {isStageComplete(stage.stage) ? (
                  <Check className="w-5 h-5" />
                ) : (
                  <span className="font-semibold">{stage.stage}</span>
                )}
              </div>

              <div className="flex-1">
                <h3
                  className={`font-semibold ${
                    isCurrentStage(stage.stage) ? 'text-blue-900' : 'text-gray-900'
                  }`}
                >
                  {stage.title}
                </h3>
                <p className="text-sm text-gray-600 mt-1">{stage.description}</p>

                {isCurrentStage(stage.stage) && (
                  <div className="mt-3">
                    {renderStageContent(stage.stage)}
                  </div>
                )}
              </div>

              {isStageComplete(stage.stage) && (
                <Check className="w-5 h-5 text-green-500" />
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Next Button */}
      {activeStage < ONBOARDING_STAGES.length && (
        <button
          onClick={handleNextStage}
          disabled={loading}
          className="mt-6 w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 disabled:bg-gray-400 flex items-center justify-center gap-2 font-medium"
        >
          {loading ? (
            'Updating...'
          ) : (
            <>
              Continue to Next Stage
              <ChevronRight className="w-5 h-5" />
            </>
          )}
        </button>
      )}

      {activeStage >= ONBOARDING_STAGES.length && (
        <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg text-center">
          <Check className="w-12 h-12 text-green-500 mx-auto mb-2" />
          <p className="text-green-800 font-medium">Onboarding Complete!</p>
          <p className="text-sm text-green-600 mt-1">
            You're all set to start using the system.
          </p>
        </div>
      )}
    </div>
  );
};

// Helper function to render stage-specific content
const renderStageContent = (stageNumber) => {
  switch (stageNumber) {
    case 0:
      return (
        <div className="bg-white rounded p-3 text-sm">
          <p className="text-gray-700">
            Welcome to the Complaint Management System! This onboarding process will guide you through the key features.
          </p>
          <ul className="mt-2 space-y-1 text-gray-600">
            <li>• Create and track complaints</li>
            <li>• Monitor complaint status</li>
            <li>• Receive notifications</li>
          </ul>
        </div>
      );

    case 1:
      return (
        <div className="bg-white rounded p-3 text-sm">
          <p className="text-gray-700">
            Complete your profile to get the most out of the system.
          </p>
          <ul className="mt-2 space-y-1 text-gray-600">
            <li>• Update your contact information</li>
            <li>• Set notification preferences</li>
            <li>• Configure your dashboard</li>
          </ul>
        </div>
      );

    case 2:
      return (
        <div className="bg-white rounded p-3 text-sm">
          <p className="text-gray-700">
            Learn the basics of creating and managing complaints.
          </p>
          <ul className="mt-2 space-y-1 text-gray-600">
            <li>• How to submit a new complaint</li>
            <li>• Understanding complaint types</li>
            <li>• Tracking complaint progress</li>
          </ul>
        </div>
      );

    default:
      return null;
  }
};