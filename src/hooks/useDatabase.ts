import { useState, useEffect } from 'react';
import { projectId, publicAnonKey } from '../utils/supabase/info';
import type { Client, Product, Transaction, Project } from '../App';

const API_URL = `https://${projectId}.supabase.co/functions/v1/make-server-e11a6ef7`;

export interface DatabaseData {
  clients: Client[];
  products: Product[];
  transactions: Transaction[];
  projects: Project[];
}

export function useDatabase() {
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);

  const loadData = async (): Promise<DatabaseData | null> => {
    try {
      console.log('Loading data from database...');
      const response = await fetch(`${API_URL}/load-data`, {
        headers: {
          'Authorization': `Bearer ${publicAnonKey}`,
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      
      if (result.success) {
        console.log('Data loaded successfully:', result.data);
        return result.data;
      } else {
        console.error('Failed to load data:', result.message);
        return null;
      }
    } catch (error) {
      console.error('Error loading data:', error);
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  const saveData = async (data: DatabaseData): Promise<boolean> => {
    try {
      setIsSaving(true);
      console.log('Saving data to database...', data);
      
      const response = await fetch(`${API_URL}/save-data`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${publicAnonKey}`,
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      
      if (result.success) {
        console.log('Data saved successfully at:', result.timestamp);
        setLastSaved(new Date());
        return true;
      } else {
        console.error('Failed to save data:', result.message);
        return false;
      }
    } catch (error) {
      console.error('Error saving data:', error);
      return false;
    } finally {
      setIsSaving(false);
    }
  };

  return {
    loadData,
    saveData,
    isLoading,
    isSaving,
    lastSaved,
  };
}
